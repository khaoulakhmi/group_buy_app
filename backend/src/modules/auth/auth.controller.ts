
import type { Request, Response } from 'express';

import {
  requestOtpSchema,
  verifyOtpSchema,
  profileSchema,
} from './auth.schema.js';

import {
  requestOtp,
  verifyOtp,
  getMe,
  getInterests,
  completeProfile,
} from './auth.service.js';

// Request OTP
export async function requestOtpController(
  req: Request,
  res: Response
) {
  const { phone } = requestOtpSchema.parse(req.body);

  const result = await requestOtp(phone);

  return res.status(200).json(result);
}

// Verify OTP
export async function verifyOtpController(
  req: Request,
  res: Response
) {
  const { phone, code } = verifyOtpSchema.parse(req.body);

  const result = await verifyOtp(phone, code);

  return res.status(200).json(result);
}

// Retrieve current user
export async function getMeController(
  req: Request,
  res: Response
) {
  const result = await getMe(req.user!.id);

  return res.status(200).json(result);
}

// Retrieve available interests
export async function getInterestsController(
  _req: Request,
  res: Response
) {
  const result = await getInterests();

  return res.status(200).json(result);
}

// Complete customer profile
export async function completeProfileController(
  req: Request,
  res: Response
) {
  const data = profileSchema.parse(req.body);

  const result = await completeProfile(
    req.user!.id,
    data
  );

  return res.status(200).json(result);
}
