import { Router } from 'express';
import { asyncHandler, validate } from '../middleware/error';
import { protect } from '../middleware/auth';
import { register, login, me, registerSchema, loginSchema } from '../controllers/auth.controller';

const router = Router();
router.post('/register', validate(registerSchema), asyncHandler(register));
router.post('/login', validate(loginSchema), asyncHandler(login));
router.get('/me', asyncHandler(protect), asyncHandler(me));

export default router;
