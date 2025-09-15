# NestJS + MongoDB API + React (Ant Design v5) – Two Separate Apps

## Structure
```
server/   # NestJS API with JWT auth
client/   # React + Vite + TS + AntD v5
```

## 1) Server (API)
```bash
cd server
cp .env.example .env
# edit .env -> set MONGO_URI, JWT_SECRET, FRONTEND_ORIGIN
npm i
npm run start:dev
```
Optional seed (creates admin user `admin@example.com` / `Admin@123`):
```bash
npm run seed
```
**Base URL:** `http://localhost:3000/api`

**Endpoints:**
- `POST /auth/login` *(open)* → `{ email, password }` → `{ access_token }`
- `GET /users` *(protected)* → list users
- `GET /users/me` *(protected)* → current user
- `PATCH /users/me` *(protected)* → `{ name?, newPassword? }`

## 2) Client (React + AntD)
```bash
cd client
cp .env.example .env
# Set VITE_API_URL=http://localhost:3000/api
npm i
npm run dev
```
Open `http://localhost:5173` and login with the seeded credentials.
