import express from 'express';
import { Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import route from './routes/authRoute.js';
import connectDB from './DB/db.js';

connectDB();

const app = express();

app.use(cors({ credentials: true, origin: `http://localhost:5173` }));

app.use(express.json());
app.use(cookieParser());
app.use('/api/v1/auth', route);

app.get('/', (req: Request, res: Response) => {
  res.send('I am live');
});

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
