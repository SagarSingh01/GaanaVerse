# 🎵 GaanaVerse

### A Full-Stack Music Streaming Platform Built with the MERN Stack

GaanaVerse is a full-stack music streaming application developed using the **MongoDB, Express.js, React.js, and Node.js (MERN)** stack.

It is an independent project built to explore modern full-stack development concepts, including authentication, email verification, role-based authorization, music uploads, audio streaming, REST APIs, database integration, and responsive user interfaces.

GaanaVerse provides two types of user experiences:

- **Listeners:** Browse available tracks and stream music.
- **Artists:** Access an artist dashboard, upload music, and manage their tracks.

This is an independent educational project. It is not affiliated with, sponsored by, or endorsed by Spotify AB or any other music-streaming company.

---

## ✨ Features

### 🔐 Authentication & Security

- User and Artist registration
- Email verification using OTP (One-Time Password)
- Secure login and logout
- JWT authentication using HTTP-only cookies
- Password and OTP hashing using bcrypt
- Protected frontend routes
- Role-based access control for Listeners and Artists
- Persistent authentication across page refreshes
- Backend authentication and authorization

### 🎧 Music Experience

- Browse available music tracks
- Stream audio directly within the application
- Dedicated music player for individual tracks
- Artist information displayed alongside tracks
- Responsive music interface
- Loading and error states
- Audio playback interface

### 🎤 Artist Features

- Artist-specific dashboard
- Upload music tracks
- Manage uploaded tracks
- Artist profile and related pages
- Track management functionality
- Artist-only protected functionality

### 🎨 User Interface & Experience

- Original GaanaVerse branding
- Modern dark interface with cyan, violet, and fuchsia accents
- Responsive layouts for mobile, tablet, and desktop
- Smooth UI animations using Framer Motion
- Tailwind CSS styling
- React Icons
- Toast notifications
- Client-side navigation using React Router

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Vite | Development server and build tool |
| Tailwind CSS | Responsive UI styling |
| Framer Motion | UI animations |
| React Router | Client-side routing |
| Axios | HTTP requests and API integration |
| React Icons | Icons and interface elements |
| React Hot Toast | Notifications |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object data modeling |
| JWT | Authentication |
| bcrypt | Password and OTP hashing |
| cookie-parser | Cookie handling |
| Nodemailer | Email delivery |
| Gmail OAuth2 | Email service authentication |

### Deployment & Infrastructure

| Platform | Purpose |
|---|---|
| Vercel | Frontend hosting |
| Render | Backend hosting |
| MongoDB Atlas | Cloud database |

---

## 🏗️ System Architecture

GaanaVerse follows a frontend-backend architecture where the React application communicates with the Express API, which handles authentication, business logic, and database operations.

```text
                  ┌──────────────────────┐
                  │       Browser        │
                  │     React + Vite     │
                  └──────────┬───────────┘
                             │
                             │ HTTP / Axios
                             ▼
                  ┌──────────────────────┐
                  │     Express API      │
                  │       Node.js        │
                  └──────────┬───────────┘
                             │
             ┌───────────────┼───────────────┐
             │               │               │
             ▼               ▼               ▼
      ┌────────────┐  ┌────────────┐  ┌────────────┐
      │    Auth    │  │   Music    │  │   Email    │
      │ JWT/Cookie │  │  Services  │  │  Service   │
      └────────────┘  └─────┬──────┘  └────────────┘
                            │
                            ▼
                  ┌──────────────────────┐
                  │       MongoDB        │
                  │     MongoDB Atlas    │
                  └──────────────────────┘
```

---

## 📁 Project Structure

The project is organized into separate frontend and backend applications.

```text
GaanaVerse/
│
├── Server/
│   ├── src/
│   │   ├── Controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   │
│   ├── server.js
│   └── package.json
│
├── GaanaVerse/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── Components/
│   │   ├── Context Api/
│   │   ├── Custom Hooks/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vercel.json
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🔐 Authentication Flow

GaanaVerse uses JWT-based authentication with HTTP-only cookies and email OTP verification during registration.

### Registration & Email Verification

```text
             User
               │
               ▼
          Registration
               │
               ▼
      Validate User Details
               │
               ▼
       Create User Account
               │
               ▼
          Generate OTP
               │
               ▼
        Hash and Store OTP
               │
               ▼
        Send OTP via Email
               │
               ▼
          Enter OTP
               │
               ▼
          Verify OTP
               │
          ┌────┴────┐
          │         │
        Invalid    Valid
          │         │
          ▼         ▼
        Reject   Verify Email
                   │
                   ▼
             Registration
              Completed
```

### Login Flow

```text
             User
               │
               ▼
             Login
               │
               ▼
      Validate Credentials
               │
               ▼
      Verify Password using
             bcrypt
               │
               ▼
          Generate JWT
               │
               ▼
        Set HTTP-only Cookie
               │
               ▼
       Authenticated User
```

### Why HTTP-only Cookies?

The JWT is stored in an HTTP-only cookie, preventing client-side JavaScript from directly accessing the authentication token.

The frontend uses Axios with credentials enabled to communicate with the backend:

```javascript
import axios from "axios";

export const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});
```

---

## 🛡️ Protected Routes & Role-Based Access

GaanaVerse uses protected routes to control access based on authentication status and user roles.

```text
                 Application
                      │
                      ▼
               User Logged In?
                  /       \
                NO         YES
                │           │
                ▼           ▼
              Login     Check User Role
                            │
                  ┌─────────┴─────────┐
                  │                   │
                  ▼                   ▼
               Listener             Artist
                  │                   │
                  ▼                   ▼
              Music App        Artist Dashboard
```

Authentication state is maintained using the **React Context API** and checked through the backend `/api/auth/me` endpoint.

Frontend route protection improves navigation and user experience. Backend authorization is also enforced for protected API operations.

---

## 🔌 API Overview

The following table provides an overview of the main API endpoints used by the application.

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user or artist |
| POST | `/api/auth/verify-email` | Verify email using OTP |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | Log out the current user |
| GET | `/api/auth/me` | Get the authenticated user |

### Music Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/music` | Fetch available music tracks |
| POST | `/api/music/upload` | Upload a music track (Artist access) |

> **Note:** API request fields, response structures, and additional endpoints may evolve. Refer to the backend route and controller files for the latest implementation.

---

## 🚀 Getting Started

Follow these instructions to run GaanaVerse locally.

### Prerequisites

Make sure you have the following installed or configured:

- [Node.js](https://nodejs.org/)
- npm
- MongoDB Atlas account or a local MongoDB instance
- Gmail OAuth2 credentials for the configured Nodemailer email service
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/SagarSingh01/GaanaVerse.git

cd GaanaVerse
```

### 2. Set Up the Backend

Navigate to the Backend directory:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `Server` directory:

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

# Gmail OAuth2 Configuration
GOOGLE_USER=your_email@gmail.com
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REFRESH_TOKEN=your_google_refresh_token
```

The email variables above are for a Gmail OAuth2 configuration. Add any additional environment variables required by your backend implementation.

### 3. Configure Backend CORS

In `Server/src/app.js`, configure CORS to allow your local frontend and deployed frontend origins.

Example:

```javascript
import cors from "cors";

app.use(
    cors({
        origin: [
            "https://YOUR_FRONTEND_DOMAIN"
        ],
        credentials: true
    })
);
```

Ensure that your production cookie settings support the frontend and backend origins.

### 4. Start the Backend

Run:

```bash
npm start
```

The backend should be available at:

```text
http://localhost:3000
```

### 5. Set Up the Frontend

Open another terminal from the project root:

```bash
cd GaanaVerse
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `GaanaVerse` directory:

```env
VITE_API_URL=http://localhost:3000
```

### 6. Start the Frontend

Run:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

You should now be able to access the local GaanaVerse application.

---

## 🌍 Environment Variables

Configure the following environment variables before running the application.

### Backend — `Server/.env`

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWTs |
| `GOOGLE_USER` | Gmail account used for sending emails |
| `GOOGLE_CLIENT_ID` | Google OAuth2 client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth2 client secret |
| `GOOGLE_REFRESH_TOKEN` | Google OAuth2 refresh token |

### Frontend — `Frontend/.env`

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

### Security Guidelines

- Never commit `.env` files to GitHub.
- Never expose your JWT secret or database credentials.
- Keep OAuth client secrets and refresh tokens private.
- Frontend variables prefixed with `VITE_` are exposed to the browser.
- Never store sensitive credentials in frontend environment variables.

---

## 🌐 Deployment

GaanaVerse uses separate services for frontend hosting, backend hosting, and database management.

| Component | Platform | Deployment |
|---|---|---|
| Frontend | Vercel | [GaanaVerse](https://gaanaverse.vercel.app) |
| Backend | Render | [Backend API](https://gaanaverse.onrender.com) |
| Database | MongoDB Atlas | Cloud Database |

### React Router Refresh Support on Vercel

GaanaVerse uses React Router for client-side navigation.

Directly opening or refreshing routes such as `/music/:id` requires Vercel to serve the frontend `index.html` file.

Add the following configuration to `GaanaVerse/vercel.json`:

```json
{
    "rewrites": [
        {
            "source": "/(.*)",
            "destination": "/index.html"
        }
    ]
}
```

This allows React Router to handle client-side routes correctly after the frontend application loads.

### Production Configuration Checklist

Before deploying or updating the production application:

- [ ] Configure the production `MONGO_URI` on Render.
- [ ] Configure the production `JWT_SECRET` on Render.
- [ ] Configure the production `VITE_API_URL` on Vercel.
- [ ] Allow the deployed frontend origin in backend CORS.
- [ ] Configure secure cookie options for production.
- [ ] Verify frontend and backend communication.
- [ ] Keep credentials and secrets out of the repository.
- [ ] Redeploy services after changing environment variables.

---

## 💡 What I Learned

Building GaanaVerse helped me understand how frontend and backend applications work together to create a complete full-stack product.

### Frontend Development

- React component architecture
- React Router and nested routes
- Context API for shared state management
- Custom React Hooks
- Axios and API integration
- Protected and role-based routes
- Authentication state management
- Form validation
- Loading and error states
- Responsive UI development using Tailwind CSS
- UI animations using Framer Motion

### Backend Development

- REST API development
- Express.js middleware
- MVC-style project organization
- MongoDB and Mongoose
- Password hashing using bcrypt
- JWT authentication
- HTTP-only cookie authentication
- Role-based authorization
- Email OTP generation and verification
- OTP hashing and validation
- Email delivery using Nodemailer and Gmail OAuth2
- CORS configuration
- Backend error handling

### Deployment & Production

- Frontend deployment using Vercel
- Backend deployment using Render
- MongoDB Atlas configuration
- Production environment variables
- Frontend and backend integration
- Cross-origin cookie configuration
- SPA route rewrites for React Router

---

## 📈 Future Improvements

Potential features and enhancements planned for future development:

- [ ] Like and unlike music tracks
- [ ] Playlist creation and management
- [ ] Listening history
- [ ] Advanced music discovery
- [ ] Enhanced artist analytics
- [ ] Improved audio player controls
- [ ] More personalized music recommendations

---

## 📚 Project Purpose

GaanaVerse is a learning-focused full-stack application built to understand the complete lifecycle of a modern web application.

```text
        Frontend
           │
           ▼
       API Requests
           │
           ▼
 Authentication & Authorization
           │
           ▼
      Email Verification
           │
           ▼
       Backend Logic
           │
           ▼
     Database Operations
           │
           ▼
        API Response
           │
           ▼
        Frontend UI
```

The objective is not simply to recreate the appearance of an existing music platform. It is to build an independent application while understanding authentication, authorization, data flow, API communication, database operations, and deployment architecture.

---

## 👨‍💻 Author

**Sagar Singh**

MERN Stack Developer | BCA Student

- GitHub: [SagarSingh01](https://github.com/SagarSingh01)

---

## ⭐ Support

If you find GaanaVerse interesting, consider giving the repository a ⭐ on GitHub!

<div align="center">

### 🎵 Built with React, Node.js & MongoDB

**Learn → Build → Deploy → Improve**

</div>
