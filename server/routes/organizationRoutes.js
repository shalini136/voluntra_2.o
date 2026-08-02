import express from 'express';
import {
  createOrganization,
  searchOrganizations,
  getMyOrganization,
  createJoinRequest,
  getPendingJoinRequests,
  approveJoinRequest,
  getOrganizationDashboard,
  updateMemberRole
} from '../controllers/organizationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/mine', protect('organizer'), getMyOrganization);
router.get('/', protect('organizer'), searchOrganizations);
router.post('/', protect('organizer'), createOrganization);
router.get('/:id/dashboard', protect('organizer'), getOrganizationDashboard);
router.get('/:id/join-requests', protect('organizer'), getPendingJoinRequests);
router.post('/:id/join-request', protect('organizer'), createJoinRequest);
router.post('/:id/join-requests/:reqId/approve', protect('organizer'), approveJoinRequest);
router.patch('/:id/members/:memberId/role', protect('organizer'), updateMemberRole);

export default router;
