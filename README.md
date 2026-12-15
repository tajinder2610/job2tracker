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

## Deployment

- Render: create a Node web service with root directory `server`, build command `npm install`, and start command `npm start`. Set `MONGODB_URI` and `JWT_SECRET`. Set `CORS_ORIGINS` to the Vercel frontend URL after deployment.
- Vercel: import the repository and set root directory `client`, framework preset `Vite`, and environment variable `VITE_API_URL` to the Render service URL (for example, `https://your-service.onrender.com`). The [client/vercel.json](client/vercel.json) file provides the SPA rewrite.

## API (all /applications routes need `Authorization: Bearer <token>`)
| Method | Route | Purpose |
|---|---|---|
| GET | / | API service information |
| GET | /api/health | Health check |
| POST | /api/auth/signup | Create account |
| POST | /api/auth/login | Get a JWT |
| GET | /api/auth/me | Current user |
| GET | /api/applications?status=&search= | List and filter |
| GET | /api/applications/stats | Count per status |
| POST | /api/applications | Create |
| GET, PUT, DELETE | /api/applications/:id | Read, update, delete |
