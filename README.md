# Job Application Tracker
Stack: MongoDB, Express, React, Node.js

## Setup
Needs Node 20.6+ and MongoDB (local or Atlas).
```bash
npm run install:all
cp server/.env.example server/.env   # set MONGODB_URI and JWT_SECRET
npm run seed                         # demo data
npm run dev                          # http://localhost:5173
```
Demo login: `demo@example.com` / `demo1234`

## API (all /applications routes need `Authorization: Bearer <token>`)
| Method | Route | Purpose |
|---|---|---|
| GET | /api/health | Health check |
| POST | /api/auth/signup | Create account |
| POST | /api/auth/login | Get a JWT |
| GET | /api/auth/me | Current user |
| GET | /api/applications?status=&search= | List and filter |
| GET | /api/applications/stats | Count per status |
| POST | /api/applications | Create |
| GET, PUT, DELETE | /api/applications/:id | Read, update, delete |
