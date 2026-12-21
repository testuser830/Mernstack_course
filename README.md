<div align="center">

  <h1>💖 MERNApp — Full-Stack Social & Matching Platform</h1>

  <p>
    <strong>Discover connections, match mutually, and chat in real time.</strong><br />
    A production-ready MERN Stack application styled with a modern <em>Light Pink, Lavender & White</em> aesthetic — engineered progressively across Modules 1–16.
  </p>

  <p>
    <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Express_5-1E1B4B?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=0f172a" alt="React" />
    <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Socket.io-EC4899?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.io" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_v4-9333EA?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>

  <p>
    <img src="https://img.shields.io/badge/Auth-JWT_%2B_bcrypt-f43f5e?style=flat-square" alt="JWT Auth" />
    <img src="https://img.shields.io/badge/Media-Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary" />
    <img src="https://img.shields.io/badge/Payments-Stripe_%2F_Mock-635BFF?style=flat-square&logo=stripe&logoColor=white" alt="Stripe" />
    <img src="https://img.shields.io/badge/Emails-Nodemailer-7C3AED?style=flat-square" alt="Nodemailer" />
    <img src="https://img.shields.io/badge/Status-Production_Ready-10B981?style=flat-square" alt="Production Ready" />
  </p>

  <p>
    <a href="#-live-links--demo">Live Links</a> •
    <a href="#-core-features">Features</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-api-endpoints">API Reference</a> •
    <a href="#-local-setup">Local Setup</a> •
    <a href="#-branch-progression-modules-416">Modules</a>
  </p>

</div>

---

## 🌐 Live Links & Demo

| Component | Platform | URL / Action |
| :--- | :--- | :--- |
| **Backend API & Socket.io** | Render | [`https://mernstack-course.onrender.com`](https://mernstack-course.onrender.com) (`GET /health`) |
| **Frontend Web App** | Vercel | Deploy `clinet/` on Vercel with `VITE_API_URL` & `VITE_SOCKET_URL` |
| **Source Repository** | GitHub | [`testuser830/Mernstack_course`](https://github.com/testuser830/Mernstack_course) |
| **Demo Walkthrough** | 2–3 Min Video | Auth & Profile → Swipe & Match → Live Socket Chat → Admin & Pricing |

---

## ✨ Core Features

| Area | Highlights |
| :--- | :--- |
| 🎨 **Romantic Modern UI** | Light Pink, Lavender & White theme with Poppins/Inter typography, glassmorphic Navbar, layered Hero showcase cards, and responsive mobile drawer. |
| 🔐 **JWT Auth & RBAC** | Secure registration/login with `bcryptjs` hashing, HTTP Bearer JWT middleware, Joi validation, and `adminOnly` role guards. |
| 📸 **Profiles & Cloud Media** | Editable user profiles with Multer + Cloudinary image upload, interest tags, and user privacy preferences. |
| 💘 **Swipe Deck & Mutual Match** | Smooth card swiping (`Like` / `Pass`), Undo stack, mutual match detection in MongoDB, and animated `It's a Match!` celebration modal. |
| 💬 **Real-Time Socket.io Chat** | Isolated match chat rooms, animated live typing indicator, instant unread count badges across Navbar & Chat, and message read-state (`PATCH /:matchId/read`). |
| 🔍 **Dynamic Search & Filters** | Multi-field discovery filtered by city, gender, age range, and interests with sorting, pagination, and saved user preferences. |
| 🔔 **Notifications & Emails** | Real-time Navbar bell unread counts, `react-toastify` popups, browser push prompt, and automated Nodemailer match email alerts. |
| 🛡️ **Admin & Premium Plans** | Admin Dashboard with KPI analytics and user block/delete moderation, plus Plus & Gold membership upgrades via Stripe / Mock checkout. |

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A["React 19 + Vite UI<br/>(Vercel / SPA)"] -->|HTTPS REST + JWT| B["Express 5 API<br/>(Render)"]
    A <-->|WebSockets| C["Socket.io Server<br/>(Match Rooms & Alerts)"]
    B --> C
    B -->|Mongoose ODM| D[("MongoDB Atlas")]
    B -->|Multer Upload| E["Cloudinary CDN"]
    B -->|SMTP Transport| F["Nodemailer Emails"]
    B -->|Checkout API| G["Stripe / Mock Billing"]
```

---

## 📁 Project Structure

```text
Mern/
├── clinet/                      # React 19 + Vite + Tailwind CSS v4 Frontend
│   ├── src/
│   │   ├── api/                 # Axios instance & Bearer interceptors
│   │   ├── assets/              # Static assets
│   │   ├── components/          # Navbar, Footer, NotificationBell, MatchModal, Cards
│   │   ├── context/             # Global UnreadProvider & Socket listeners
│   │   ├── pages/               # Home, Discover, Search, Matches, Chat, Pricing, Admin, Auth
│   │   ├── App.jsx              # Route definitions & ToastContainer
│   │   └── index.css            # Light Pink / Lavender base theme & animations
│   ├── vercel.json              # SPA refresh rewrite guard
│   └── .env.example             # Frontend env template
│
├── server/                      # Node.js + Express 5 + Socket.io Backend
│   ├── config/                  # MongoDB connection setup
│   ├── controllers/             # Auth, Swipe, Match, Message, Notification, Admin, Payment logic
│   ├── middleware/              # authMiddleware, adminOnly, errorHandler, upload
│   ├── models/                  # User, Match, Message, Notification Mongoose schemas
│   ├── routes/                  # Modular REST API routers
│   ├── scripts/                 # Admin seed script (seedAdmin.js)
│   ├── utils/                   # Cloudinary & Nodemailer email utilities
│   ├── validators/              # Joi input schemas
│   ├── index.js                 # Express bootstrap, CORS, /health & HTTP server
│   ├── socket.js                # Socket.io room, typing & live alert handlers
│   └── .env.example             # Backend env template
│
├── .prettierrc                  # Consistent formatting configuration
├── .gitignore                   # Excludes node_modules, .env, dist & logs
└── README.md
```

---

## 🔌 API Endpoints

| Route Prefix | Module | Responsibilities |
| :--- | :--- | :--- |
| `GET /health` | Monitoring | Cloud uptime, status `ok` & environment diagnostics |
| `GET /api/hello` | Health Check | Basic Express + MongoDB connectivity verification |
| `/api/users` | Users & Auth | Signup, login, profile CRUD, Cloudinary photo upload & search filters |
| `/api/swipes` | Discovery | Swipe feed candidates, like/pass recording & undo action |
| `/api/matches` | Matching | Mutual match detection, match list & match statistics |
| `/api/messages` | Real-Time Chat | Persistent chat history & mark-as-read (`PATCH /:matchId/read`) |
| `/api/notifications` | Alerts | Unread bell counts, notification feed, mark-all-read & channel prefs |
| `/api/admin` | Moderation | RBAC-protected KPI analytics & user block/delete controls |
| `/api/payments` | Subscriptions | Plus / Gold plan catalog & Stripe / Mock checkout activation |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router 7, Axios, Socket.io Client, Framer Motion, React Toastify |
| **Backend** | Node.js, Express 5, Socket.io 4, Joi Validation, Multer |
| **Database & Cloud** | MongoDB + Mongoose 9, MongoDB Atlas, Cloudinary |
| **Auth, Mail & Pay** | JSON Web Token (`jsonwebtoken`), `bcryptjs`, Nodemailer, Stripe |
| **Tooling & Hosting** | ESLint, Prettier (`.prettierrc`), Render (API), Vercel (SPA) |

---

## 🚀 Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/testuser830/Mernstack_course.git
cd Mernstack_course
```

### 2. Configure & Start Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Add MONGO_URI, JWT_SECRET, Cloudinary, Email & Stripe keys in .env
node scripts/seedAdmin.js   # Optional: creates admin@mernapp.com / Admin@12345
npm start
```

### 3. Configure & Start Frontend (`clinet/`)
```bash
cd clinet
npm install
cp .env.example .env
npm run dev
```

<details>
<summary><strong>🔑 Environment Variables Reference (Click to expand)</strong></summary>

#### Backend (`server/.env`)
```env
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-app.vercel.app,http://localhost:5173
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/mern_app
JWT_SECRET=<your_jwt_secret>
CLOUD_NAME=<your_cloudinary_cloud_name>
CLOUD_API_KEY=<your_cloudinary_api_key>
CLOUD_API_SECRET=<your_cloudinary_api_secret>
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=<your_smtp_email>
EMAIL_PASS=<your_app_password>
STRIPE_SECRET_KEY=<your_stripe_test_secret_key>
```

#### Frontend (`clinet/.env`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

</details>

---

## 📚 Branch Progression (Modules 4–16)

<details open>
<summary><strong>View Module-by-Module Git Branch Guide</strong></summary>

| Branch | Module | Key Feature Implemented |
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

</details>

---

## ☁️ Production Deployment Guide

- **Database (MongoDB Atlas):** Create a cloud cluster, allow Network Access (`0.0.0.0/0` for Render), and set `MONGO_URI`.
- **Backend (Render):** Set Root Directory to `server`, Build Command `npm install`, Start Command `npm start`, Health Check Path `/health`, and configure `CLIENT_URL` with your Vercel origin.
- **Frontend (Vercel):** Set Root Directory to `clinet`, Framework Preset `Vite`, configure `VITE_API_URL` and `VITE_SOCKET_URL` pointing to Render HTTPS, and rely on `clinet/vercel.json` for SPA client routing.

---

<div align="center">
  <p>Built with ❤️ using the <strong>MERN Stack</strong> (Modules 1–16)</p>
</div>
