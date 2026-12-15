import express from 'express';
import auth from './routes/auth.js';
import applications from './routes/applications.js';
import { notFound, errorHandler } from './middleware/error.js';

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  const allowedOrigins = (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  const origin = req.headers.origin;

  const isVercelOrigin = origin?.endsWith('.vercel.app');
  if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin) || isVercelOrigin) {
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.get('/', (req, res) => res.json({
  name: 'Job2Tracker API',
  health: '/api/health',
}));
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', auth);
app.use('/api/applications', applications);
app.use(notFound);
app.use(errorHandler);

export default app;
