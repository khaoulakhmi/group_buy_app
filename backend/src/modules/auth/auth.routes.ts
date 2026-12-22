import { Router } from "express";

import {
  requestOtpController,
  verifyOtpController,
  getMeController,
  getInterestsController,
  completeProfileController,
  refreshTokenController,
  logoutController,
  logoutAllController,
} from "./auth.controller.js";

import { requireAuth, requireRole } from "@/middleware/auth.js";

import {
  requestOtpLimiter,
  verifyOtpLimiter,
  refreshTokenLimiter,
} from "@/middleware/authRateLimit.js";

const router = Router();

// Public routes
router.post("/request-otp", requestOtpLimiter, requestOtpController);

router.post("/verify-otp", verifyOtpLimiter, verifyOtpController);

router.post("/refresh", refreshTokenLimiter, refreshTokenController);

// Protected routes
router.get("/me", requireAuth, getMeController);

router.get("/interests", requireAuth, getInterestsController);

router.patch(
  "/profile",
  requireAuth,
  requireRole("CUSTOMER"),
  completeProfileController,
);

router.post("/logout", requireAuth, logoutController);

router.post("/logout-all", requireAuth, logoutAllController);

export default router;
