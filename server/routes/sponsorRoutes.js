import express from 'express';
import { getSponsorshipRequests, respondToSponsorshipRequest } from '../controllers/sponsorController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/requests', protect('sponsor'), getSponsorshipRequests);
router.post('/requests/:id/respond', protect('sponsor'), respondToSponsorshipRequest);

export default router;
