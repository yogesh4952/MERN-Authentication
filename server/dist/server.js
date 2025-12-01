import express from 'express';
const app = express();
import connectDB from './DB/db.js';
import route from './routes/authRoute.js';
connectDB();
app.use(express.json());
app.use('/api/v1/auth', route);
app.get('/', (req, res) => {
    res.send('I am live');
});
app.listen(4000, () => {
    console.log(`http://localhost:4000`);
});
