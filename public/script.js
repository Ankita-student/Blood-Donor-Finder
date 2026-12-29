
const $ = selector => document.querySelector(selector);

const GROUPS = [
    'O-', 'O+', 'A-', 'A+',
    'B-', 'B+', 'AB-', 'AB+'
];

let token = localStorage.getItem('token');

function setMessage(message, success = false) {
    $('#msg').textContent = message;
    $('#msg').classList.toggle('success', success);
}

function setToken(value) {
    token = value;

    if (value) {
        localStorage.setItem('token', value);
    } else {
        localStorage.removeItem('token');
    }

    document.querySelectorAll('.guest').forEach(element => {
        element.hidden = !!value;
    });

    document.querySelectorAll('.member').forEach(element => {
        element.hidden = !value;
    });
}

// Create blood group radio buttons.
$('#groups').innerHTML = GROUPS.map((group, index) => `
    <label>
        <input
            type="radio"
            name="group"
            value="${group}"
            ${index === 0 ? 'checked' : ''}
            required
        >
        <span>${group}</span>
    </label>
`).join('');

// Create blood group dropdown.
$('select[name="blood_group"]').innerHTML += GROUPS.map(group =>
    `<option value="${group}">${group}</option>`
).join('');

// API helper.
async function api(url, method = 'GET', body) {
    const headers = {};

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch('/api' + url, {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {})
    });

    let data;

    try {
        data = await response.json();
    } catch {
        data = { error: 'Invalid server response.' };
    }

    if (!response.ok) {
        if (response.status === 401) {
            setToken(null);
        }

        throw new Error(data.error || 'Something went wrong.');
    }

    return data;
}

// Navigation.
async function show(view) {
    document.querySelectorAll('main section').forEach(section => {
        section.hidden = section.id !== view;
    });

    setMessage('');
    $('#results').replaceChildren();

    if (view !== 'profile') return;

    try {
        const me = await api('/me');

        $('#hello').textContent = `Welcome, ${me.name}`;

        $('#profileDetails').textContent =
            `Blood Group: ${me.blood_group} | City: ${me.city} | Age: ${me.age}`;

        const form = $('#profileForm');

        form.elements.last_donation.value = me.last_donation || '';
        form.elements.available.checked = me.available;
        form.elements.share_phone.checked = me.share_phone;

    } catch (error) {
        setToken(null);
        await show('login');
        setMessage(error.message);
    }
}

// Form submission helper.
function onSubmit(selector, handler) {
    $(selector).addEventListener('submit', async event => {
        event.preventDefault();
        setMessage('');

        const form = event.target;

        try {
            await handler(form);
        } catch (error) {
            setMessage(error.message);
        }
    });
}

// Search donors.
onSubmit('#searchForm', async form => {
    const data = new FormData(form);

    const query = new URLSearchParams({
        group: data.get('group'),
        city: data.get('city') || '',
        compatible: data.has('compatible') ? '1' : '0'
    });

    const donors = await api('/donors?' + query.toString());

    const items = donors.map(donor => {
        const li = document.createElement('li');

        const name = document.createElement('div');
        name.className = 'donor-name';
        name.textContent = donor.name;

        const info = document.createElement('div');
        info.className = 'donor-info';
        info.textContent =
            `Blood Group: ${donor.blood_group} | City: ${donor.city}`;

        const phone = document.createElement('div');
        phone.className = 'donor-info';
        phone.textContent = donor.phone
            ? `Phone: ${donor.phone}`
            : 'Phone number not shared.';

        li.append(name, info, phone);

        return li;
    });

    $('#results').replaceChildren(...items);

    if (!items.length) {
        setMessage('No donors found. Try another city or blood group.');
    } else {
        setMessage(`${items.length} donor(s) found.`, true);
    }
});

// Registration.
onSubmit('#registerForm', async form => {
    const data = new FormData(form);

    const body = {
        name: data.get('name').trim(),
        email: data.get('email').trim(),
        password: data.get('password'),
        phone: data.get('phone').trim(),
        blood_group: data.get('blood_group'),
        city: data.get('city').trim(),
        age: Number(data.get('age')),
        last_donation: data.get('last_donation') || null,
        consent: data.has('consent'),
        share_phone: data.has('share_phone')
    };

    const result = await api('/register', 'POST', body);

    setToken(result.token);
    form.reset();

    await show('profile');
    setMessage('Registration successful!', true);
});

// Login.
onSubmit('#loginForm', async form => {
    const data = new FormData(form);

    const result = await api('/login', 'POST', {
        email: data.get('email').trim(),
        password: data.get('password')
    });

    setToken(result.token);
    form.reset();

    await show('profile');
    setMessage('Login successful!', true);
});

// Update profile.
onSubmit('#profileForm', async form => {
    const data = new FormData(form);

    await api('/me', 'PUT', {
        available: data.has('available'),
        share_phone: data.has('share_phone'),
        last_donation: data.get('last_donation') || null
    });

    setMessage('Profile updated successfully!', true);
});

// Delete account.
$('#remove').addEventListener('click', async () => {
    if (!confirm('Are you sure you want to permanently delete your account?')) {
        return;
    }

    try {
        await api('/me', 'DELETE');

        setToken(null);
        await show('search');

        setMessage('Your account has been deleted.', true);
    } catch (error) {
        setMessage(error.message);
    }
});

// Logout.
$('#logout').addEventListener('click', () => {
    setToken(null);
    show('search');
    setMessage('You have logged out successfully.', true);
});


// Navigation buttons.
document.querySelectorAll('[data-view]').forEach(button => {
    button.addEventListener('click', async () => {
        const view = button.dataset.view;

        if (view === 'search') {
            // Reset all search inputs.
            $('#searchForm').reset();

            // Clear old donor results.
            $('#results').replaceChildren();

            // Clear old messages.
            setMessage('');
        }

        await show(view);
    });
});


// Initial state.
setToken(token);

if (token) {
    show('search');
}
