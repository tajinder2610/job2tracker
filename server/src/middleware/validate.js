import { HttpError } from './error.js';
import { STATUSES } from '../models/Application.js';

const text = (v) => (typeof v === 'string' ? v.trim() : '');
const check = (fields, next) =>
  Object.keys(fields).length ? next(new HttpError(400, 'Validation failed', fields)) : next();

function credentials(body, fields) {
  if (!/^\S+@\S+\.\S+$/.test(text(body.email))) fields.email = 'Enter a valid email';
  if (typeof body.password !== 'string' || body.password.length < 8) fields.password = 'At least 8 characters';
}
export function validateSignup(req, res, next) {
  const body = req.body ?? {};
  const fields = {};
  if (!text(body.name)) fields.name = 'Name is required';
  credentials(body, fields);
  check(fields, next);
}
export function validateLogin(req, res, next) {
  const fields = {};
  credentials(req.body ?? {}, fields);
  check(fields, next);
}

export function validateApplication(req, res, next) {
  const body = req.body ?? {};
  const fields = {};
  for (const key of ['company', 'role']) {
    if (!text(body[key]) || text(body[key]).length > 100) fields[key] = 'Required, up to 100 characters';
  }
  if (!STATUSES.includes(body.status)) fields.status = 'Choose a valid status';
  if (!text(body.appliedDate) || isNaN(Date.parse(body.appliedDate))) fields.appliedDate = 'Enter a valid date';
  if (body.notes != null && (typeof body.notes !== 'string' || body.notes.length > 1000)) fields.notes = 'Up to 1000 characters';
  check(fields, next);
}
