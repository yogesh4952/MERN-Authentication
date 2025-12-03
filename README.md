# 🛡️ MERN Stack Authentication System

## 🌟 Overview

This project implements a secure, robust user authentication system using the **MERN (MongoDB, Express, React, Node.js)** stack. It utilizes **JWT (JSON Web Tokens)** for stateless, scalable authentication, **bcrypt** for secure password hashing, and follows professional standards for data handling and security.

### Key Features

- **User Registration (`/api/v1/auth/signup`)**: Securely hash passwords before saving.
- **User Login (`/api/v1/auth/login`)**: Generates and issues a time-limited JWT.
- **Protected Routes**: Middleware verifies the JWT on all authorized endpoints.
- **Client-Side Token Management**: Handles storing and sending the JWT (e.g., via `localStorage` or `HttpOnly` cookies).
- **Centralized Error Handling**: Robust server-side error management.

---

## 🛠️ Tech Stack

| Component       | Technology                                   | Role                                                          |
| :-------------- | :------------------------------------------- | :------------------------------------------------------------ |
| **Frontend**    | React, TypeScript                            | User interface, state management, form handling.              |
| **State**       | React Hooks (e.g., `useState`, `useContext`) | Local component state and global authentication state.        |
| **Backend**     | Node.js, Express.js, TypeScript              | API server and routing.                                       |
| **Database**    | MongoDB (via Mongoose)                       | Persistent storage for user records (email, hashed password). |
| **Auth**        | JSON Web Tokens (`jsonwebtoken`), `bcrypt`   | Token creation/validation and password hashing.               |
| **HTTP Client** | Axios                                        | Frontend client for API interaction.                          |

---

## ⚙️ Setup and Installation

### 1\. Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v18+) and **npm**
- **MongoDB** (Local instance or remote cluster URL)

### 2\. Backend Setup (`/server`)

Navigate to the root of your project directory and set up the server:

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Create a .env file and add environment variables (see next section)

# Run the development server
npm run dev
# or for production build: npm run build && node dist/server.js
```

### 3\. Frontend Setup (`/client`)

Open a **new terminal tab** and set up the React application:

```bash
# Navigate to the client directory
cd client

# Install dependencies
npm install

# Run the client application
npm run dev
```

The frontend should now be running at `http://localhost:5173` (or similar port).

---

## 🔐 Environment Variables

Create a file named **`.env`** in the **`/server`** directory and populate it with the following secure variables. **Do not commit this file to Git.**

| Variable     | Description                               | Example Value                            |
| :----------- | :---------------------------------------- | :--------------------------------------- |
| `PORT`       | Server port                               | `3000`                                   |
| `MONGO_URI`  | Connection string for MongoDB             | `mongodb://localhost:27017/mern_auth_db` |
| `JWT_SECRET` | **CRITICAL**: Secret key for signing JWTs | `a_long_random_string_for_security_456`  |

---

## 🌐 API Endpoints

All endpoints are prefixed with `/api`.

| HTTP Method | Endpoint            | Description                              | Access        |
| :---------- | :------------------ | :--------------------------------------- | :------------ |
| `POST`      | `/api/auth/signup`  | Register a new user.                     | Public        |
| `POST`      | `/api/auth/login`   | Authenticate user and issue JWT.         | Public        |
| `POST`      | `/api/auth/logout`  | Invalidate the token/session (optional). | Protected     |
| `GET`       | `/api/user/profile` | Retrieve the logged-in user's data.      | **Protected** |

### Example Request (Login)

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```

**Successful Response Body:**

```json
{
  "success": true,
  "message": "Login Successful",
  "token": "WILL BE in cookies ..."
}
```

---

## 🛡️ Security Architecture

### Token Handling

- **Stateless Authentication**: We use JWTs, meaning the server does not need to store session information in a central database, improving scalability.
- **Client Storage**: The frontend is responsible for storing the received JWT. For maximum security, consider using **`HttpOnly` Cookies** instead of `localStorage` (which is vulnerable to XSS).

### Password Security

- **Bcrypt**: Passwords are never stored in plain text. We use the `bcrypt` library with a suitable **salt round count (e.g., 10)** to generate strong, one-way hashes.

---

## 📝 Contributions

Feel free to open issues or submit pull requests. If you're contributing code, please ensure it adheres to the existing TypeScript conventions and include unit/integration tests for new features.


# NOTE 
 This project focused on strong backend foundation rather than frontend. Using the backend code we can easily scale the code as per our need. Frontend is just for showcase.
 Made frontend to check the backend in client and show the integration of frontend and backend