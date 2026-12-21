
import type { Request, Response } from 'express';

import {
  requestOtpSchema,
  verifyOtpSchema,
} from './auth.schema.js';

import {
  requestOtp,
  verifyOtp,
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
