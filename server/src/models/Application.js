import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  appliedDate: { type: Date, required: true },
  notes: { type: String, trim: true, maxlength: 1000, default: '' },
}, { timestamps: true });

export default mongoose.model('Application', schema);
