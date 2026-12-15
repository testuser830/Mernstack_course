# MERNApp — Full-Stack Social & Matching Web Application

A complete, production-ready **MERN Stack** application built progressively across Modules 1–16, featuring JWT authentication, Cloudinary photo uploads, interactive swipe cards, mutual match detection, real-time Socket.io chat, dynamic MongoDB search & filters, email & toast notifications, role-based Admin Dashboard, and Stripe/Mock premium plans.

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
| `module-16` | Module 16 | Codebase Cleanup, `.prettierrc` & Final Portfolio Documentation |

## Tech Stack

- **Frontend (`clinet/`):** React 19, Vite, Tailwind CSS, React Router, Axios Interceptors, Socket.io Client, React Toastify
- **Backend (`server/`):** Node.js, Express, MongoDB + Mongoose, JWT + bcryptjs, Joi, Multer + Cloudinary, Socket.io, Nodemailer, Stripe

## Local Setup

### 1. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Update MONGO_URI and JWT_SECRET in .env
node scripts/seedAdmin.js   # Optional: creates admin@mernapp.com / Admin@12345
npm run dev
```

### 2. Frontend (`clinet/`)
```bash
cd clinet
npm install
cp .env.example .env
npm run dev
```

## Production Deployment

- **Database:** MongoDB Atlas cluster URI in `MONGO_URI`
- **Backend (Render / Railway):** Root directory `server`, health check path `/health`, set `CLIENT_URL` to your Vercel URL
- **Frontend (Vercel):** Root directory `clinet`, SPA rewrites configured in `clinet/vercel.json`, set `VITE_API_URL` and `VITE_SOCKET_URL`
