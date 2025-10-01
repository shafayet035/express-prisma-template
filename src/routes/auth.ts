import { Router } from 'express';
import { login, register } from '@/controllers/auth.controller';
import { asyncHandler } from '@/middlewares/error.middleware';
import { validateSchema } from '@/middlewares/validation.middleware';
import { loginSchema, registerSchema } from '@/schemas/auth.schema';
import { authLimiter } from '@/middlewares/rate-limiter.middleware';

const router: Router = Router();

router.post('/register', authLimiter, validateSchema(registerSchema), asyncHandler(register));
router.post('/login', authLimiter, validateSchema(loginSchema), asyncHandler(login));

export default router;
