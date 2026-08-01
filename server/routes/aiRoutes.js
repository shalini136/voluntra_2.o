import express from 'express';
import { parseBrochure, draftEvent, suggestSponsors } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/parse-brochure', protect('organizer'), parseBrochure);
router.post('/draft-event', protect('organizer'), draftEvent);
router.post('/suggest-sponsors', protect('organizer'), suggestSponsors);

export default router;
