# Job2Tracker

Job2Tracker is a web app for organizing job applications. Track each opportunity, review application status counts, and search or filter your applications from a single dashboard.

## Features

- Create an account and sign in
- Add, edit, and delete job applications
- Track applications as Applied, Interview, Offer, or Rejected
- Search applications by company and filter by status
- View application counts by status

## Technology

- **Frontend:** React, React Router, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens

## Run locally

### Requirements

- Node.js 20.6 or newer
- MongoDB, either a local instance or MongoDB Atlas

### Install and configure

From the repository root, install the project dependencies:

```bash
npm run install:all
```

Create a server environment file by copying `server/.env.example` to `server/.env`. Set `MONGODB_URI` to your MongoDB connection string and replace `JWT_SECRET` with a strong, private value. Keep `.env` files and secrets out of source control.

For PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

For macOS, Linux, or Git Bash:

```bash
cp server/.env.example server/.env
```

Start the frontend and backend together:

```bash
npm run dev
```

Open the frontend at [http://localhost:5173](http://localhost:5173). The API runs on port `4000` by default.

### Optional demo data

To create the sample account and applications, run:

```bash
npm run seed
```

This resets the existing demo account and its applications each time it runs. Demo credentials: `demo@example.com` / `demo1234`. Do not use these credentials in production.

## Deployment

The app is deployed as separate frontend and backend services.

### Backend — Render

Create a Node.js web service with:

- **Root directory:** `server`
- **Build command:** `npm install`
- **Start command:** `npm start`
- **Health check path:** `/api/health`

Configure these environment variables in Render:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Private signing secret for authentication tokens |
| `CORS_ORIGINS` | Allowed frontend origin, such as `https://your-app.vercel.app` |

Render provides the `PORT` environment variable at runtime.

### Frontend — Vercel

Import the repository into Vercel and configure:

- **Root directory:** `client`
- **Framework preset:** Vite
- **Environment variable:** `VITE_API_URL`, set to the backend service URL, such as `https://your-service.onrender.com`

The [client/vercel.json](client/vercel.json) file configures client-side routing.

## API reference

Application endpoints require an `Authorization: Bearer <token>` header. Sign in or create an account to receive a token.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | API service information |
| GET | `/api/health` | Health check |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Sign in and receive a token |
| GET | `/api/auth/me` | Get the signed-in user |
| GET | `/api/applications?status=&search=` | List and filter applications |
| GET | `/api/applications/stats` | Get counts by status |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Get an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
