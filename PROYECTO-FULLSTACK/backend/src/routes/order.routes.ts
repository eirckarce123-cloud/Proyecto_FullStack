import { Router } from 'express';
import { asyncHandler, validate } from '../middleware/error';
import { protect, authorize } from '../middleware/auth';
import { create, list, getOne, updateStatus, createOrderSchema, statusSchema } from '../controllers/order.controller';

const router = Router();
router.use(asyncHandler(protect)); // todas las rutas de pedidos requieren login

router.post('/', validate(createOrderSchema), asyncHandler(create));
router.get('/', asyncHandler(list));
router.get('/:id', asyncHandler(getOne));
router.patch('/:id/status', authorize('admin'), validate(statusSchema), asyncHandler(updateStatus));

export default router;
