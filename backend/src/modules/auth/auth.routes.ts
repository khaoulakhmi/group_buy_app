
import { Router } from 'express';

import {
  requestOtpController,
  verifyOtpController,
  getMeController,
  getInterestsController,
  completeProfileController,
} from './auth.controller.js';

import {
  requireAuth,
  requireRole,
} from '@/middleware/auth.js';

const router = Router();

// Public routes
router.post(
  '/request-otp',
  requestOtpController
);

router.post(
  '/verify-otp',
  verifyOtpController
);

// Protected routes
router.get(
  '/me',
  requireAuth,
  getMeController
);

router.get(
  '/interests',
  requireAuth,
  getInterestsController
);

router.patch(
  '/profile',
  requireAuth,
  requireRole('CUSTOMER'),
  completeProfileController
);

export default router;
