import { Router } from 'express';
import { asyncHandler, validate } from '../middleware/error';
import { protect, authorize } from '../middleware/auth';
import { list, getOne, create, update, remove, productSchema } from '../controllers/product.controller';

const router = Router();

// Lectura pública (la tienda la usa sin login). Escritura solo admin.
router.get('/', asyncHandler(list));
router.get('/:id', asyncHandler(getOne));
router.post('/', asyncHandler(protect), authorize('admin'), validate(productSchema), asyncHandler(create));
router.put('/:id', asyncHandler(protect), authorize('admin'), validate(productSchema), asyncHandler(update));
router.delete('/:id', asyncHandler(protect), authorize('admin'), asyncHandler(remove));

export default router;
