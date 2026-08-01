import express from 'express';
import { getMessages, postMessage } from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/event/:id', protect(), getMessages);
router.post('/event/:id', protect(), postMessage);

export default router;
