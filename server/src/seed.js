import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import User from './models/User.js';
import Application from './models/Application.js';

await connectDB();
const email = 'demo@example.com';
const old = await User.findOne({ email });
if (old) {
  await Application.deleteMany({ user: old._id });
  await old.deleteOne();
}
const user = await User.create({ name: 'Demo User', email, passwordHash: await bcrypt.hash('demo1234', 10) });
const rows = [
  ['Acme Labs', 'Frontend Developer', 'Applied', '2026-12-01'],
  ['Globex', 'Full Stack Developer', 'Interview', '2026-11-24'],
  ['Initech', 'Node.js Developer', 'Rejected', '2026-11-10'],
  ['Umbrella', 'React Developer', 'Offer', '2026-11-02'],
];
await Application.insertMany(rows.map(([company, role, status, appliedDate]) => ({ user: user._id, company, role, status, appliedDate })));
console.log('Seeded demo@example.com / demo1234');
await mongoose.disconnect();
