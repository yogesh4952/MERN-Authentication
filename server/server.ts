import express from 'express';
const app = express();
import { Request, Response } from 'express';
import connectDB from './DB/db.js';
import route from './routes/authRoute.js';
import { Compressor } from 'mongodb';

connectDB();

app.use(express.json());
app.use('/api/v1/auth', route);

app.get('/', (req: Request, res: Response) => {
  res.send('I am live');
});

app.listen(4000, () => {
  console.log(`http://localhost:4000`);
});
