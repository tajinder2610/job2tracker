import app from './app.js';
import { connectDB } from './db.js';

await connectDB();
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
