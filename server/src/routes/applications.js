import { Router } from 'express';
import mongoose from 'mongoose';
import Application, { STATUSES } from '../models/Application.js';
import { requireAuth } from '../middleware/auth.js';
import { validateApplication } from '../middleware/validate.js';
import { HttpError } from '../middleware/error.js';

const router = Router();
router.use(requireAuth);

// whitelist fields so a client can never set "user"
const pick = ({ company, role, status, appliedDate, notes = '' }) => ({ company, role, status, appliedDate, notes });
const owned = (req) => ({ _id: req.params.id, user: req.userId });
const found = (doc) => {
  if (!doc) throw new HttpError(404, 'Application not found');
  return doc;
};

router.post('/', validateApplication, async (req, res) => {
  res.status(201).json(await Application.create({ ...pick(req.body), user: req.userId }));
});

router.get('/', async (req, res) => {
  const query = { user: req.userId };
  const { status, search } = req.query;
  if (STATUSES.includes(status)) query.status = status;
  if (typeof search === 'string' && search.trim()) {
    const safe = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    query.company = { $regex: safe, $options: 'i' };
  }
  res.json(await Application.find(query).sort({ appliedDate: -1 }));
});

// must be declared before '/:id'
router.get('/stats', async (req, res) => {
  const rows = await Application.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(req.userId) } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const stats = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  rows.forEach((r) => { stats[r._id] = r.count; });
  res.json(stats);
});

router.get('/:id', async (req, res) => {
  res.json(found(await Application.findOne(owned(req))));
});

router.put('/:id', validateApplication, async (req, res) => {
  const options = { new: true, runValidators: true };
  res.json(found(await Application.findOneAndUpdate(owned(req), pick(req.body), options)));
});

router.delete('/:id', async (req, res) => {
  found(await Application.findOneAndDelete(owned(req)));
  res.status(204).end();
});

export default router;
