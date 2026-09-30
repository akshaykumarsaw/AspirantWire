# AspirantWire

A comprehensive news and education platform with article management, multi-role user authentication, institution submissions, and admin dashboard.

## Project Overview

- **Frontend:** React 18 + Vite + Tailwind CSS v4 + React Router v6
- **Backend:** Node.js + Express + MongoDB + Mongoose  
- **Authentication:** JWT (7-day validity) + 6-digit OTP verification + bcryptjs password hashing
- **File Handling:** Multer + Sharp (80% compression, WebP format)
- **Features:** Article management, bookmarks, institution submissions, admin controls, dark mode, multi-language support (English / Kannada)

---

## Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB Community Server & MongoDB Compass (or MongoDB Atlas)
- npm or yarn

---

### 1. Database Setup (MongoDB & Compass)

1. Make sure **MongoDB Community Server** is running locally (default service port: `27017`).
2. Open **MongoDB Compass** and connect to:
   ```
   mongodb://127.0.0.1:27017
   ```
3. The database used by the app is `aspirantwire`.

---

### 2. Backend Setup

```bash
cd server
npm install
```

Create or verify `server/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
MONGO_URI=mongodb://127.0.0.1:27017/aspirantwire
JWT_SECRET=aspirantwire_dev_secret_jwt_key_2026

# Optional for development (leave blank for Console OTP mode)
EMAIL_USER=
EMAIL_PASS=
```

#### Seed Default Data & Test Accounts
Run the seed script to populate sample articles and default accounts:
```bash
npm run seed
```

This creates pre-verified test accounts:
- 👑 **Admin:** `admin@aspirantwire.com` (Password: `admin123`)
- 📖 **Reader:** `reader@aspirantwire.com` (Password: `reader123`)
- 🏫 **Institution:** `institution@aspirantwire.com` (Password: `inst123`)

#### Start Backend Server
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

---

### 3. Frontend Setup

```bash
cd client
npm install
```

Create or verify `client/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

#### Start Frontend Dev Server
```bash
npm run dev
```
Frontend runs at `http://localhost:3000`.

---

## Authentication Guide

### How It Works
1. **User Registration:**
   - User submits username, email, and password.
   - Password is encrypted with `bcryptjs`.
   - A unique 6-digit OTP code is generated (valid for 5 minutes).
2. **Email Verification:**
   - **In Development Mode:** If `EMAIL_USER` / `EMAIL_PASS` are not set in `.env`, the 6-digit OTP code is **printed directly in the backend terminal** and passed to the verification screen with a 1-click **"Auto-fill"** helper button. You can test signups immediately without configuring an email server!
   - **In Production Mode:** An automated HTML email is sent via Nodemailer to the user's inbox.
3. **Login & Sessions:**
   - Login verifies credentials and ensures email is verified.
   - Issues a secure signed **JWT token** valid for 7 days.
   - User profile and token are stored in localStorage for seamless sessions.

### Setting Up Real Email Sending (Gmail App Password)
To send real verification emails to inboxes:
1. Go to your [Google Account Security Settings](https://myaccount.google.com/security).
2. Ensure **2-Step Verification** is turned ON.
3. Search for **App Passwords** in your Google Account.
4. Create a new App Password named `AspirantWire`.
5. Copy the 16-character generated password and update `server/.env`:
   ```env
   EMAIL_USER=your-actual-email@gmail.com
   EMAIL_PASS=xxxx xxxx xxxx xxxx
   ```
6. Restart the backend server.

---

## Available Commands

### Frontend (`client/`)
```bash
npm run dev          # Start Vite dev server on port 3000
npm run build        # Build production bundle
npm run preview      # Preview production build
```

### Backend (`server/`)
```bash
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start production server
npm run seed         # Populate sample users and articles
npm test             # Run Jest tests
```

---

## Tech Stack

**Frontend:**
- React 18, React Router v6, Vite
- Tailwind CSS v4, Axios
- React Quill (rich text editor), Lucide React (icons)
- React Hot Toast (toast alerts)

**Backend:**
- Express.js 5, Node.js
- MongoDB & Mongoose 8
- JSON Web Tokens (JWT), Bcryptjs
- Multer & Sharp (image optimization & WebP conversion)
- Nodemailer (email verification & password reset)
- CORS & Express Rate Limiting

---

## Browser Support

Chrome, Firefox, Safari, Edge (latest versions)
