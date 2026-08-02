import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
import { seedDatabase } from './seed.js';

import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import certificateRoutes from './routes/certificateRoutes.js';
import sponsorRoutes from './routes/sponsorRoutes.js';
import donationRoutes from './routes/donationRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import feedRoutes from './routes/feedRoutes.js';
import organizationRoutes from './routes/organizationRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Voluntra API is running smoothly', time: new Date() });
});

// API Routes
app.use('/api', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/sponsor', sponsorRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/organizations', organizationRoutes);
app.use('/api/feedback', feedbackRoutes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect DB & Launch
connectDB().then(async () => {
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Voluntra Express API server running on port ${PORT}`);
    console.log(`====================================================`);
  });
}).catch(err => {
  console.error('[Server Startup Error]', err);
});
