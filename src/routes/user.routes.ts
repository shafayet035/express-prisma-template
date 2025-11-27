import { Router } from 'express';
import { requireAuth } from '@/middlewares/auth.middleware';
import { getProfile, updateProfile } from '@/controllers/user.controller';
import { asyncHandler } from '@/middlewares/error.middleware';

const router: Router = Router();

// All routes here require authentication
router.use(requireAuth);

// GET /api/users/profile - Get current user profile
router.get('/profile', asyncHandler(getProfile));

// PUT /api/users/profile - Update current user profile
router.put('/profile', asyncHandler(updateProfile));

export default router;
