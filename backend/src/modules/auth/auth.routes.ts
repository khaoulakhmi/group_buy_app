import { Router } from 'express';
import { z } from 'zod';
import { requestOtp, verifyOtp } from './auth.service.js';

const router = Router();
const phone = z.string().regex(/^0[567]\d{8}$/, 'Ex: 0555123456');

router.post('/request-otp', async (req, res) => {
  const body = z.object({ phone }).parse(req.body);
  await requestOtp(body.phone);
  res.json({ ok: true });
});

router.post('/verify-otp', async (req, res) => {
  const body = z.object({ phone, code: z.string().length(6) }).parse(req.body);
  res.json(await verifyOtp(body.phone, body.code));
});

export default router;