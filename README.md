# Mernstack_course (Module 4)

Full-stack MERN Stack workspace up to Module 4:

- `clinet/` — React + Vite + React Router + TailwindCSS frontend (`Navbar`, `Home`, `Login`, `Signup`, reusable `Input` & `Button`)
- `server/` — Node.js + Express + MongoDB/Mongoose + dotenv + Joi validation REST API (`/api/hello`, `/api/users/register`, `/api/users/login`, CRUD)

## Run Locally

### Backend (`server/`)
1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI`.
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
