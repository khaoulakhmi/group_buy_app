import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';
import { AppError } from '../../utils/AppError.js';

export async function requestOtp(phone: string) {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  await prisma.otpCode.create({
    data: {
      phone,
      codeHash: await bcrypt.hash(code, 10),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 min
    },
  });
  console.log(`[DEV] OTP for ${phone}: ${code}`); // replace with SMS later
}

export async function verifyOtp(phone: string, code: string) {
  const otp = await prisma.otpCode.findFirst({
    where: { phone, used: false, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: 'desc' },
  });
  if (!otp || !(await bcrypt.compare(code, otp.codeHash))) {
    throw new AppError(400, 'Invalid or expired code');
  }

  await prisma.otpCode.update({ where: { id: otp.id }, data: { used: true } });

  const user = await prisma.user.upsert({ where: { phone }, update: {}, create: { phone } });
  if (user.isBlocked) throw new AppError(403, 'Account blocked');

  const token = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: '30d' });
  return { token, user };
}