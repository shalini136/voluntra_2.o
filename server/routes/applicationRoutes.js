import express from 'express';
import {
  applyForRole, getApplicantsForEvent, acceptApplication, rejectApplication, confirmPreEventAttendance, getMyApplication
} from '../controllers/applicationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect('volunteer'), applyForRole);
router.get('/my/:eventId', protect('volunteer'), getMyApplication);      // volunteer checks own application
router.get('/event/:eventId', protect('organizer'), getApplicantsForEvent);
router.post('/:id/accept', protect('organizer'), acceptApplication);
router.post('/:id/reject', protect('organizer'), rejectApplication);
router.post('/:id/confirm', protect('volunteer'), confirmPreEventAttendance);

export default router;
