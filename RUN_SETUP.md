# CodeMate Run Setup (Frontend + Backend + MongoDB)

## 1) Prerequisites

- Install Node.js LTS (includes `npm`)
- Have MongoDB Atlas or local MongoDB running

## 2) Backend setup

From project root:

```powershell
cd backend
npm install
copy .env.example .env
```

Set these keys in `backend/.env`:

- `PORT=5000`
- `MONGO_URI=<your mongodb connection string>`
- `JWT_SECRET=<any strong secret>`

Run backend:

```powershell
npm run dev
```

Expected logs:

- `MongoDB Connected`
- `Backend listening on port 5000`

## 3) Frontend setup

Open a new terminal in project root:

```powershell
npm install
set VITE_API_BASE_URL=http://localhost:5000
npm run dev
```

Open URL shown by Vite (usually `http://localhost:5173`).

## 4) Data flow now

- Frontend calls backend via `src/lib/api.js`
- Backend APIs persist to MongoDB (users, posts, messages, certificates, calls)
- Account details, posts, certificates, messaging users, and call statuses are fetched from DB-backed APIs

## 5) Quick verify checklist

- Register/Login -> user created/fetched from DB
- Edit profile -> saved in DB
- Create post -> appears from DB
- Open network user -> profile/posts/certs loaded from DB
- Messaging -> chat saved/retrieved from DB
- Call action -> call record/status saved in DB
