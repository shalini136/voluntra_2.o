import express from 'express';
import { verifyCertificate, batchGenerateCertificates } from '../controllers/certificateController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public verification
router.get('/verify/:id', verifyCertificate);

// Organizer batch generate
router.post('/generate', protect('organizer'), batchGenerateCertificates);

export default router;
