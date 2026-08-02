import express from 'express';
import {
  registerVolunteer, loginVolunteer, getVolunteerDashboard,
  registerOrganizer, loginOrganizer,
  registerSponsor, loginSponsor,
  sendRegistrationOtp, verifyRegistrationOtp
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// OTP Routes
router.post('/send-otp', sendRegistrationOtp);
router.post('/verify-otp', verifyRegistrationOtp);

// Volunteer
router.post('/volunteer/register', registerVolunteer);
router.post('/volunteer/login', loginVolunteer);
router.get('/volunteer/dashboard/:id', protect('volunteer'), getVolunteerDashboard);

// Organizer
router.post('/organizer/register', registerOrganizer);
router.post('/organizer/login', loginOrganizer);

// Sponsor
router.post('/sponsor/register', registerSponsor);
router.post('/sponsor/login', loginSponsor);

export default router;
