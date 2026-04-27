import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import teacherPositionRoutes from './routes/teacherPositionRoutes.js';
import teacherRoutes from './routes/teacherRoutes.js';

dotenv.config();

// Kết nối database
connectDB();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

import { loggerMiddleware } from './middlewares/loggerMiddleware.js';

app.use(loggerMiddleware);

// Routes
app.use('/api/teacher-positions', teacherPositionRoutes);
app.use('/api/teachers', teacherRoutes);

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
