# Mernstack_course

Full-stack MERN Stack course demo workspace containing:

- `clinet/` — React + Vite + React Router + TailwindCSS frontend (`Navbar`, `Home`, `Login`, `Signup`, reusable `Input` & `Button`)
- `server/` — Node.js + Express + MongoDB/Mongoose + Joi + Bcrypt + JWT authentication REST API (`/api/hello`, `/api/users/register`, `/api/users/login`, `/api/users/profile`, CRUD)

## Run Locally

### Backend (`server/`)
1. Copy `server/.env.example` to `server/.env` and update `MONGO_URI` & `JWT_SECRET`.
2. Install & start:
   ```bash
   cd server
   npm install
   npm start
   ```

### Frontend (`clinet/`)
```bash
cd clinet
npm install
npm run dev
```
