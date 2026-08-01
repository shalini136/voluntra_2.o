import express from 'express';
import {
  createEvent, publishEvent, getEvents, getEventById, getOrganizerDashboard,
  startEvent, endEvent, generateReport, downloadReportPDF
} from '../controllers/eventController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public
router.get('/', getEvents);
router.get('/organizer/dashboard', protect('organizer'), getOrganizerDashboard);
router.get('/:id/report.pdf', downloadReportPDF);
router.get('/:id', getEventById);

// Organizer Protected
router.post('/', protect('organizer'), createEvent);
router.put('/:id/publish', protect('organizer'), publishEvent);
router.post('/:id/start', protect('organizer'), startEvent);
router.post('/:id/end', protect('organizer'), endEvent);
router.post('/:id/generate-report', protect('organizer'), generateReport);

export default router;
