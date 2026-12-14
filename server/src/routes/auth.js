import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import { HttpError } from '../middleware/error.js';
import { validateSignup, validateLogin } from '../middleware/validate.js';

const router = Router();
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });
const session = (u) => ({
  token: jwt.sign({ sub: u.id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: publicUser(u),
});

router.post('/signup', validateSignup, async (req, res) => {
  const { name, email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });
  res.status(201).json(session(user));
});

router.post('/login', validateLogin, async (req, res) => {
  const user = await User.findOne({ email: req.body.email.trim().toLowerCase() });
  const ok = user && (await bcrypt.compare(req.body.password, user.passwordHash));
  if (!ok) throw new HttpError(401, 'Wrong email or password');
  res.json(session(user));
});

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) throw new HttpError(401, 'Account no longer exists');
  res.json({ user: publicUser(user) });
});

export default router;
