# Luxe Beauty Studio

A full-stack salon online booking system built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## Run locally

Backend:

```powershell
cd backend
npm install
copy .env.example .env
npm run dev
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

Set `MONGODB_URI` in `backend/.env` to enable MongoDB persistence. If it is absent or unavailable, the backend uses an in-memory local fallback.
