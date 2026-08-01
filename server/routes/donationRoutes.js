import express from 'express';
import { createDonation, getEventDonationTotal } from '../controllers/donationController.js';

const router = express.Router();

router.post('/', createDonation); // Public / Sponsor checkout
router.get('/event/:id/total', getEventDonationTotal);

export default router;
