# 🩸 Blood Donor Finder

### Connecting Blood Donors with People in Need

Blood Donor Finder is a full-stack web application designed to help people find available blood donors based on blood group and city. It provides a simple platform where donors can register, manage their profiles, and make their availability visible to people searching for blood donors.

The goal is to make blood donor discovery easier, faster, and more accessible.

---

## 🌟 Features

- 🔍 **Search Blood Donors:** Find donors using blood group and city.
- 🩸 **Blood Group Compatibility:** Search for compatible blood groups.
- 👤 **Donor Registration:** Create an account and register as a blood donor.
- 🔐 **Secure Authentication:** User login and registration using JWT authentication.
- 🔒 **Password Protection:** Passwords are hashed using bcrypt.
- 📋 **Donor Profile Management:** Update donor availability and personal profile information.
- 📞 **Privacy Control:** Donors can choose whether to share their phone numbers.
- 🚪 **Logout:** Securely log out of the donor account.
- ❌ **Account Deletion:** Permanently delete a donor account.
- 📱 **Responsive Interface:** User-friendly interface for different screen sizes.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework and REST APIs |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
Blood-Donor-Finder/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   └── Donor.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── donorRoutes.js
│   │
│   ├── .env
│   └── server.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/Blood-Donor-Finder.git
```

### 2. Navigate to the Project Directory

```bash
cd Blood-Donor-Finder
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the MongoDB URI with your own MongoDB Atlas connection string and use a strong, private JWT secret.

### 5. Start the Application

For development:

```bash
npm run dev
```

Or run:

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:5000
```

---

## 🗄️ Database

This application uses MongoDB Atlas to store donor information.

Donor records include:

- Name
- Email address
- Password (hashed)
- Phone number
- Blood group
- City
- Age
- Last donation date
- Donor availability
- Phone-sharing preference

---

## 🔐 Security

- JWT-based authentication.
- Password hashing with bcryptjs.
- Protected API routes.
- Environment variables for sensitive configuration.
- Optional phone number visibility controlled by donors.

---


## 🚀 Future Improvements

- Email and SMS notifications for urgent blood requests.
- Location-based donor search.
- Donor request and response system.
- Admin dashboard for donor management.
- Blood donation history tracking.
- Integration with maps for nearby donor discovery.

---

## 🎯 Project Objective

The main objective of Blood Donor Finder is to build a simple and accessible platform that connects blood donors with people looking for compatible blood groups.

This project demonstrates practical implementation of full-stack web development, REST API integration, database management, authentication, and frontend-backend communication.

---

## 👩‍💻 Developer

**Ankita Das**

Computer Science and Engineering Student

---


If you find this project useful, consider giving this repository a ⭐ on GitHub!

**Made with ❤️ to help connect blood donors with people in need.**
