import express from 'express';
import multer from 'multer';
import { parseBrochure, draftEvent, suggestSponsors } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/parse-brochure', protect('organizer'), upload.single('brochure'), parseBrochure);
router.post('/draft-event', protect('organizer'), draftEvent);
router.post('/suggest-sponsors', protect('organizer'), suggestSponsors);

export default router;
