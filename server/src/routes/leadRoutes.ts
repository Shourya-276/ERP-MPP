import { Router } from 'express';
import * as leadController from '../controllers/leadController';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/authMiddleware';

const router = Router();

// Lead Actions (Create uses optional auth so logged-in receptionists are tracked)
router.post('/', optionalAuthMiddleware, leadController.createLead);

// All other dashboard routes require authentication
router.use(authMiddleware);

router.get('/recent', leadController.getRecentLeads);
router.get('/stats', leadController.getReceptionistStats);
router.get('/lookup', leadController.lookupLead);
router.get('/sales-executives', leadController.getSalesExecutives);

router.get('/search/:query', leadController.searchLeads);
router.get('/:friendlyId', leadController.getLeadByFriendlyId);
router.patch('/:friendlyId', leadController.updateLead);
router.patch('/:friendlyId/revisit', leadController.updateToRevisit);
router.patch('/:friendlyId/waitlist', leadController.moveToWaitlist);
router.post('/:friendlyId/assign', leadController.assignLead);
router.post('/:friendlyId/feedback', leadController.saveFeedback);

export default router;
