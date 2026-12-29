
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Donor = require('../models/Donor');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const GROUPS = [
    'O-', 'O+', 'A-', 'A+',
    'B-', 'B+', 'AB-', 'AB+'
];

// Generate authentication token.
function createToken(id) {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is missing in backend/.env');
    }

    return jwt.sign(
        { id: id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
}

// Validate optional donation date.
function parseDonationDate(value) {
    if (!value) {
        return null;
    }

    if (typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        throw new Error('Please enter a valid donation date.');
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== value ||
        date > new Date()
    ) {
        throw new Error('Please enter a valid past donation date.');
    }

    return date;
}

// REGISTER DONOR
router.post('/register', async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            blood_group,
            city,
            age,
            last_donation,
            consent,
            share_phone
        } = req.body;

        if (
            !name ||
            !email ||
            !password ||
            !phone ||
            !blood_group ||
            !city
        ) {
            return res.status(400).json({
                error: 'Please fill in all required fields.'
            });
        }

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof phone !== 'string' ||
            typeof city !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                error: 'Invalid input format.'
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.toLowerCase().trim();
        const cleanPhone = phone.trim();
        const cleanCity = city.trim();

        if (cleanName.length > 80 || cleanCity.length > 80) {
            return res.status(400).json({
                error: 'Name or city is too long.'
            });
        }

        if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
            return res.status(400).json({
                error: 'Please enter a valid email.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                error: 'Password must contain at least 8 characters.'
            });
        }

        if (password.length > 128) {
            return res.status(400).json({
                error: 'Password is too long.'
            });
        }

        if (!/^[0-9+()\-\s]{7,20}$/.test(cleanPhone)) {
            return res.status(400).json({
                error: 'Please enter a valid phone number.'
            });
        }

        if (!GROUPS.includes(blood_group)) {
            return res.status(400).json({
                error: 'Invalid blood group.'
            });
        }

        if (
            !Number.isInteger(Number(age)) ||
            Number(age) < 18 ||
            Number(age) > 65
        ) {
            return res.status(400).json({
                error: 'Age must be between 18 and 65.'
            });
        }

        if (consent !== true) {
            return res.status(400).json({
                error: 'Please provide consent before registering.'
            });
        }

        const existing = await Donor.findOne({
            email: cleanEmail
        });

        if (existing) {
            return res.status(409).json({
                error: 'Email already registered. Please log in.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const donor = await Donor.create({
            name: cleanName,
            email: cleanEmail,
            password: hashedPassword,
            phone: cleanPhone,
            blood_group,
            city: cleanCity,
            age: Number(age),
            last_donation: parseDonationDate(last_donation),
            available: true,
            consent: true,
            share_phone: share_phone === true
        });

        const token = createToken(donor._id);

        return res.status(201).json({
            message: 'Registration successful!',
            token
        });

    } catch (error) {
        console.error('Registration error:', error.message);

        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Email already registered. Please log in.'
            });
        }

        return res.status(400).json({
            error: error.message || 'Registration failed.'
        });
    }
});

// LOGIN DONOR
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                error: 'Please enter your email and password.'
            });
        }

        const donor = await Donor.findOne({
            email: email.toLowerCase().trim()
        }).select('+password');

        if (!donor) {
            return res.status(401).json({
                error: 'Invalid email or password.'
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            donor.password
        );

        if (!validPassword) {
            return res.status(401).json({
                error: 'Invalid email or password.'
            });
        }

        return res.json({
            message: 'Login successful!',
            token: createToken(donor._id)
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(500).json({
            error: 'Login failed.'
        });
    }
});

// GET LOGGED-IN DONOR PROFILE
router.get('/me', requireAuth, async (req, res) => {
    const donor = req.user;

    res.json({
        name: donor.name,
        email: donor.email,
        phone: donor.phone,
        blood_group: donor.blood_group,
        city: donor.city,
        age: donor.age,

        last_donation: donor.last_donation
            ? donor.last_donation.toISOString().slice(0, 10)
            : '',

        available: donor.available,
        share_phone: donor.share_phone
    });
});

// UPDATE DONOR PROFILE
router.put('/me', requireAuth, async (req, res) => {
    try {
        const {
            available,
            last_donation,
            share_phone
        } = req.body;

        if (
            typeof available !== 'boolean' ||
            typeof share_phone !== 'boolean'
        ) {
            return res.status(400).json({
                error: 'Invalid profile information.'
            });
        }

        req.user.available = available;
        req.user.share_phone = share_phone;
        req.user.last_donation = parseDonationDate(last_donation);

        await req.user.save();

        res.json({
            message: 'Profile updated successfully.'
        });

    } catch (error) {
        res.status(400).json({
            error: error.message || 'Unable to update profile.'
        });
    }
});

// DELETE DONOR ACCOUNT
router.delete('/me', requireAuth, async (req, res) => {
    try {
        await Donor.findByIdAndDelete(req.user._id);

        res.json({
            message: 'Account deleted successfully.'
        });

    } catch (error) {
        console.error('Delete account error:', error.message);

        res.status(500).json({
            error: 'Unable to delete account.'
        });
    }
});

module.exports = router;
