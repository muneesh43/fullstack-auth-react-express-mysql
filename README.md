# 🔐 Full Stack Authentication App (React + Express + MySQL)

A simple full-stack authentication system where users can register, log in, and view their profile using protected routes.

---

## 🚀 Features

- User Registration with:
  - Name
  - Email
  - Phone Number
  - College Name
  - Password (encrypted using bcrypt)
- User Login with JWT Authentication
- Protected Profile Route
- JWT-based Authorization Middleware
- MySQL Database Integration
- RESTful API Architecture
- React Frontend with Protected Routing

---

## 🛠 Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- JWT (jsonwebtoken)
- bcryptjs
- MySQL

---

## 📁 Project Structure

Auth-App/
│
├── backend/
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ │ └── authController.js
│ ├── middleware/
│ │ └── authMiddleware.js
│ ├── routes/
│ │ └── authRoutes.js
│ ├── .env
│ ├── server.js
│ └── package.json
│
└── frontend/
├── src/
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ └── Profile.jsx
│ ├── services/
│ │ └── api.js
│ ├── App.jsx
│ └── main.jsx
└── package.json

---

## ⚙️ Backend Setup

### 1. Go to backend folder

```bash
cd backend
npm install

Create MySQL Database
CREATE DATABASE auth_app;
USE auth_app;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  phone VARCHAR(15),
  college VARCHAR(150),
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


Configure DB Connection

In backend/config/db.js:
import mysql from "mysql2";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "YOUR_PASSWORD",
  database: "auth_app",
});


Start Backend Server
npm run dev
http://localhost:5000


Frontend Setup
1. Go to frontend folder
cd frontend

2. Install dependencies
npm install

3. Start React App
npm run dev


Frontend runs on:

http://localhost:5173

🔐 API Endpoints
Register
POST /api/auth/register

Login
POST /api/auth/login

Profile (Protected)
GET /api/auth/profile
Headers:
Authorization: Bearer <JWT_TOKEN>

🧪 Testing

APIs tested using Postman

Frontend tested via browser

JWT authentication verified using protected routes

📌 Future Improvements

Form validation

Password reset

Email verification

Refresh tokens

UI improvements

👨‍💻 Author

Muneesh
Final Year B.Tech CSE Student
Full Stack Web Developer (MERN / PERN)

⭐ If you like this project, give it a star!