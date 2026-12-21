# MERNApp — Full-Stack Social & Matching Web Application

![MERN Stack](https://img.shields.io/badge/Stack-MERN%20(MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node)-9333ea?style=for-the-badge)
![Socket.io](https://img.shields.io/badge/Real--Time-Socket.io-ec4899?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/UI-Tailwind%20CSS%20v4-f43f5e?style=for-the-badge)

A complete, production-ready **MERN Stack** dating & social matching platform built progressively across Modules 1–16 — featuring JWT authentication, Cloudinary photo uploads, interactive swipe cards, mutual match detection, real-time Socket.io chat with unread badges, dynamic MongoDB search & filters, Nodemailer & Toastify notifications, role-based Admin Dashboard, and Stripe / Mock premium memberships.

---

## Live Links & Demo

- **Backend API (Render):** `https://mernstack-course.onrender.com` (Health Check: `/health`)
- **Frontend App (Vercel):** Connect `clinet/` on Vercel and set `VITE_API_URL` + `VITE_SOCKET_URL`
- **Demo Video (2–3 Min Walkthrough):** Record Auth -> Swipe & Match -> Live Chat -> Admin & Pricing flow

---

## Core Features

- **Authentication & Security:** JWT tokens, `bcryptjs` password hashing, RBAC (`adminOnly` middleware), and Joi schema validation.
- **Profiles & Cloud Media:** Editable user profiles with Multer + Cloudinary image upload and privacy toggles.
- **Interactive Swipe Deck & Matching:** Smooth card swiping, Like/Pass actions, Undo stack, and mutual match detection with `It's a Match!` modal.
- **Real-Time Socket.io Chat:** Private match chat rooms, live typing indicator, instant unread count badges, and MongoDB message persistence.
- **Smart Search & Filters:** Filter users by city, gender, age range, and interests with sorting, pagination, and saved preferences.
- **Notifications & Emails:** Navbar unread notification bell, `react-toastify` popups, browser push option, and Nodemailer match email alerts.
- **Admin Dashboard & Premium Plans:** KPI analytics, user moderation (block/delete), and Plus / Gold subscriptions via Stripe or mock checkout.

---

## API Endpoints Overview

| Prefix | Purpose |
| :--- | :--- |
| `GET /health` | Render/Cloud uptime & environment health check |
| `/api/users` | Auth (signup/login), profile CRUD, photo upload & filter search |
| `/api/swipes` | Swipe feed, like/pass actions & undo |
| `/api/matches` | Mutual match detection & match list |
| `/api/messages` | Chat history & mark-messages-read (`PATCH /:matchId/read`) |
| `/api/notifications` | Unread counts, notification list & read-all |
| `/api/admin` | RBAC-protected KPI analytics & user moderation |
| `/api/payments` | Subscription plans & Stripe / mock checkout |

---

## Tech Stack

- **Frontend (`clinet/`):** React 19, Vite, Tailwind CSS v4, React Router, Axios Interceptors, Socket.io Client, React Toastify, Framer Motion
- **Backend (`server/`):** Node.js, Express 5, MongoDB + Mongoose, JWT + bcryptjs, Joi, Multer + Cloudinary, Socket.io, Nodemailer, Stripe

---

## Local Setup

### 1. Clone Repository
```bash
git clone https://github.com/testuser830/Mernstack_course.git
cd Mernstack_course
```

### 2. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Update MONGO_URI, JWT_SECRET, Cloudinary, Email & Stripe keys in .env
node scripts/seedAdmin.js   # Optional: creates admin@mernapp.com / Admin@12345
npm start
```

### 3. Frontend (`clinet/`)
```bash
cd clinet
npm install
cp .env.example .env
npm run dev
```

---

## Branch Guide (Module-by-Module Progression)

| Branch | Module | Key Feature Added |
| :--- | :--- | :--- |
| `module-4` | Module 4 | Core Express REST API & MongoDB User CRUD |
| `module-6` | Module 6 | User Profiles, Joi Validation & Cloudinary Photo Upload |
| `module-7` | Module 7 | Swipe Discovery Feed & Undo Stack |
| `module-8` | Module 8 | Interactive Swipe Deck Cards |
| `module-9` | Module 9 | Mutual Match Detection, `MatchModal`, Matches Tab & Stats |
| `module-10` | Module 10 | Real-Time Chat with Socket.io Rooms & Typing Indicator |
| `module-11` | Module 11 | Dynamic Search, Multi-Field Filters, Sorting, Pagination & Saved Prefs |
| `module-12` | Module 12 | Nodemailer Match Emails, Toastify Popups & Unread Notification Bell |
| `module-13` | Module 13 | Role-Based Admin Dashboard, KPI Analytics & Block/Delete Moderation |
| `module-14` | Module 14 | Stripe / Mock Checkout, Plus & Gold Plans & Express Premium Gate |
| `module-15` | Module 15 | Production CORS, `/health` Check, `vercel.json` & `.env.example` |
| `module-16` | Module 16 | Codebase Cleanup, `.prettierrc`, Portfolio `README.md` & UI Showcase |

---

## Production Deployment

- **Database:** MongoDB Atlas cluster URI in `MONGO_URI`
- **Backend (Render):** Root directory `server`, Start Command `npm start`, Health Check Path `/health`, set `CLIENT_URL` to your Vercel URL
- **Frontend (Vercel):** Root directory `clinet`, SPA rewrites configured in `clinet/vercel.json`, set `VITE_API_URL` and `VITE_SOCKET_URL` to your Render HTTPS URL
