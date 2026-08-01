import express from 'express';
import { checkIn, checkOut } from '../controllers/attendanceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/checkin', protect('volunteer'), checkIn);
router.post('/checkout', protect('volunteer'), checkOut);

export default router;
