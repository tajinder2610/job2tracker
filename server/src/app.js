import express from 'express';
import auth from './routes/auth.js';
import { notFound, errorHandler } from './middleware/error.js';

const app = express();
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', auth);
app.use(notFound);
app.use(errorHandler);

export default app;
