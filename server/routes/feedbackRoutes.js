import express from 'express';
import { submitFeedback, getEventRating, getOrganizationRating } from '../controllers/feedbackController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect('volunteer'), submitFeedback);
router.get('/event/:id', getEventRating);
router.get('/organization/:id', getOrganizationRating);

export default router;
