import express from 'express';
import { getFeed, likeFeedPost } from '../controllers/feedController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect(), getFeed); // Any logged in role can view
router.post('/:id/like', protect(), likeFeedPost);

export default router;
