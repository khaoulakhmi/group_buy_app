
import { Router } from 'express';

import {
  requestOtpController,
  verifyOtpController,
} from './auth.controller.js';

import { requireAuth } from '@/middleware/auth.js';
import { prisma } from '@/lib/prisma.js';

const router = Router();

// Public routes
router.post('/request-otp', requestOtpController);

router.post('/verify-otp', verifyOtpController);

// Protected routes
router.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: {
      id: req.user!.id,
    },
  });

  res.json(user);
});

export default router;
