import jwt from 'jsonwebtoken';
import { HttpError } from './error.js';

export function requireAuth(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) return next(new HttpError(401, 'Please log in'));
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).sub;
    next();
  } catch {
    next(new HttpError(401, 'Invalid or expired token'));
  }
}
