import { Router } from 'express';
import { asyncHandler } from '../middleware/error';
import { protect, authorize } from '../middleware/auth';
import { getStats } from '../controllers/stats.controller';

const router = Router();
router.get('/', asyncHandler(protect), authorize('admin'), asyncHandler(getStats));

export default router;
