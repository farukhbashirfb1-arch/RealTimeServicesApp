# Real Time Services App

MERN stack FYDP project: web-based on-demand service marketplace connecting **Service Seekers** and **Service Providers**.

## Stack
- MongoDB, Express.js, React.js, Node.js
- JWT auth (role-based: seeker/provider), Clerk-ready env config
- Google Maps API integration (location/proximity)
- Firebase-ready notification config
- REST API

## Quick Start
### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env with your MongoDB URI and keys
npm install
npm run seed   # optional demo data
npm run dev
```
### 2) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Backend: `http://localhost:5000`  
Frontend: `http://localhost:5173`

## Demo Accounts (after seed)
- Seeker: `seeker@demo.com` / `Password123!`
- Provider: `provider@demo.com` / `Password123!`

## Environment
See `.env.example` files. Real keys go in `.env` (gitignored).
