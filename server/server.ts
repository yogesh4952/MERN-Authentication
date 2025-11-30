import express from 'express';
const app = express();
import { Request, Response } from 'express';

app.get('/', (req: Request, res: Response) => {
  res.send('Get Request to homepage');
});

app.listen(4000, () => {
  console.log(`http://localhost:4000`);
});
