import express from 'express';
import cookieParser from 'cookie-parser';
import authRoutes from './auth.routes';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api', authRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`http://localhost:${3000}`);
});