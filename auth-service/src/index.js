
import express, { json } from 'express';
import db from './config/db.js';
import routes from './routes/authRoutes.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(json());

db(process.env.MONGO_URI);

app.use('/auth', routes);

app.listen(process.env.PORT, () => console.log('Auth running'));
