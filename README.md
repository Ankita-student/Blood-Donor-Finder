# 🩸 Blood Donor Finder

**A Full-Stack Blood Donation and Donor Finding Web Application**

**🌐 Live Website:** [https://blood-donor-finder-052h.onrender.com](https://blood-donor-finder-052h.onrender.com)

**📂 GitHub Repository:** [https://github.com/Ankita-student/Blood-Donor-Finder](https://github.com/Ankita-student/Blood-Donor-Finder)

---

Blood Donor Finder is a full-stack web application designed to help people find available blood donors based on their blood group and city.

The application allows users to register as blood donors, log in to their accounts, search for compatible blood donors, and manage their donor profiles.

It combines a responsive frontend with a Node.js and Express backend and MongoDB Atlas for storing donor information. JWT is used for user authentication, while bcryptjs helps protect user passwords.

## ✨ Features

- 🩸 **Donor Registration:** Register as a blood donor by providing personal information, blood group, and location.
- 🔐 **User Login:** Securely log in using registered email and password.
- 🔍 **Search Blood Donors:** Find available donors by selecting a blood group and entering a city.
- 🧬 **Blood Group Compatibility:** Search for donors belonging to compatible blood groups.
- 👤 **Donor Profile:** View and manage your donor account information.
- 🟢 **Availability Status:** Update your availability to donate blood.
- 📞 **Phone Number Privacy:** Control whether your phone number is visible to other users.
- 🔑 **Password Security:** Store passwords securely using bcryptjs hashing.
- 🚪 **Logout:** Log out of your account.
- ❌ **Account Deletion:** Delete your donor account when required.
- 📱 **Responsive Design:** Access the application across different screen sizes.
- 🗄️ **Database Management:** Store and manage donor information using MongoDB Atlas.

## 🛠️ Technologies Used

### Frontend

- HTML5: Website structure
- CSS3: Styling and responsive design
- JavaScript: Frontend functionality

### Backend

- Node.js: Backend runtime
- Express.js: Backend framework and REST APIs
- REST APIs

### Database

- MongoDB Atlas: Cloud database
- Mongoose: Database modeling

### Authentication and Security

- JSON Web Token (JWT): Authentication
- bcryptjs: Password hashing

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Nodemon

### Deployment

- Render

## 📂 Project Structure

```text
Blood-Donor-Finder/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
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
│   └── server.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Ankita-student/Blood-Donor-Finder.git
```

### 2. Navigate to the project directory

```bash
cd Blood-Donor-Finder
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace `your_mongodb_connection_string` with your own MongoDB Atlas connection string and `your_secret_key` with a strong secret key.

**Important:** Never upload `.env` file or database credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

### 6. Open the application

Visit the following URL in your browser:

```text
http://localhost:5000
```

## 🗄️ Database

MongoDB Atlas is used to store and manage donor information.

The application stores information such as:

- Donor name
- Email address
- Hashed password
- Phone number
- Blood group
- City
- Age
- Last blood donation date
- Donor availability
- Phone number sharing preference

Mongoose is used to define the database schema and perform database operations.

## 🔐 Authentication and Security

The application includes authentication and security features to protect donor accounts.

- JWT is used to authenticate registered users.
- bcryptjs is used to hash passwords before storing them.
- Protected routes prevent unauthorized access to account features.
- Environment variables are used to store sensitive configuration.
- Donors can control the visibility of their phone numbers.

## 🌐 Backend API Endpoints

The application uses REST APIs to handle user authentication, donor registration, profile management, and donor searches.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` | Register a new donor |
| POST | `/api/login` | Log in to an account |
| GET | `/api/me` | Retrieve the logged-in donor profile |
| PUT | `/api/me` | Update donor profile information |
| DELETE | `/api/me` | Delete the donor account |
| GET | `/api/donors` | Search for available blood donors |

## 🚀 Deployment

The application is deployed using Render, while MongoDB Atlas is used as the cloud database.

- **Hosting Platform:** Render
- **Build Command:** `npm install`
- **Start Command:** `npm run start`
- **Database:** MongoDB Atlas
- **Environment Variables:** `MONGO_URI`, `JWT_SECRET`

**Live Application:** [https://blood-donor-finder-052h.onrender.com](https://blood-donor-finder-052h.onrender.com)

## 🎯 Project Objective

The main objective of Blood Donor Finder is to develop a simple and user-friendly platform that helps connect blood donors with people searching for blood.

This project provides practical experience in full-stack web development, user authentication, REST API development, database management, frontend-backend integration, and cloud deployment.

It also helped me understand how to build and deploy a complete web application using modern web technologies.

## 👩‍💻 Author

**Ankita Das**

Computer Science and Engineering

GitHub: [Ankita-student](https://github.com/Ankita-student)

Project Repository: [Blood Donor Finder](https://github.com/Ankita-student/Blood-Donor-Finder)

---

