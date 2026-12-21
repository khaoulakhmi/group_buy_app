
import { randomInt } from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';
import { AppError } from '../../utils/AppError.js';

import type { ProfileInput } from './auth.schema.js';
import type { Prisma } from '../../generated/prisma/client.js';
// OTP configuration
const OTP_EXPIRATION = 5 * 60 * 1000;
const OTP_COOLDOWN = 60 * 1000;
const OTP_REQUEST_WINDOW = 60 * 60 * 1000;

const MAX_OTP_REQUESTS = 5;
const MAX_OTP_ATTEMPTS = 5;
const MAX_HOURLY_ATTEMPTS = 10;

// Generate a secure six-digit OTP
function generateOtp(): string {
  return randomInt(0, 1_000_000)
    .toString()
    .padStart(6, '0');
}

// Request a new OTP
export async function requestOtp(phone: string) {
  // Temporary delivery method for local development
  if (
    env.NODE_ENV !== 'development' ||
    env.OTP_DEV_LOG !== 'true'
  ) {
    throw new AppError(503, 'SMS service unavailable');
  }

  const code = await prisma.$transaction(async (tx) => {
    // Prevent concurrent requests for the same phone
    await tx.$queryRaw`
      SELECT pg_advisory_xact_lock(
        hashtext(${phone}::text)
      )::text AS lock
    `;

    const now = new Date();

    const latestOtp = await tx.otpCode.findFirst({
      where: { phone },
      orderBy: { createdAt: 'desc' },
    });

    // Check resend cooldown
    if (
      latestOtp &&
      now.getTime() - latestOtp.createdAt.getTime() <
        OTP_COOLDOWN
    ) {
      throw new AppError(
        429,
        'Please wait before requesting another code'
      );
    }

    // Count OTP requests during the last hour
    const requestsCount = await tx.otpCode.count({
      where: {
        phone,
        createdAt: {
          gte: new Date(
            now.getTime() - OTP_REQUEST_WINDOW
          ),
        },
      },
    });

    if (requestsCount >= MAX_OTP_REQUESTS) {
      throw new AppError(
        429,
        'Too many OTP requests. Try again later'
      );
    }

    // Generate and hash the new OTP
    const otp = generateOtp();
    const codeHash = await bcrypt.hash(otp, 10);

    // Invalidate previous OTP codes
    await tx.otpCode.updateMany({
      where: {
        phone,
        used: false,
      },
      data: {
        used: true,
      },
    });

    // Store the new OTP
    await tx.otpCode.create({
      data: {
        phone,
        codeHash,
        expiresAt: new Date(
          Date.now() + OTP_EXPIRATION
        ),
      },
    });

    return otp;
  }, { isolationLevel: 'ReadCommitted' });

  // Development only
  console.log(`[DEV] OTP for ${phone}: ${code}`);

  return {
    ok: true,
    expiresIn: OTP_EXPIRATION / 1000,
    resendAfter: OTP_COOLDOWN / 1000,
  };
}

// Verify OTP and authenticate user
export async function verifyOtp(
  phone: string,
  code: string
) {
  const user = await prisma.$transaction(async (tx) => {
    // Prevent simultaneous verification of the same OTP
    await tx.$queryRaw`
      SELECT pg_advisory_xact_lock(
        hashtext(${phone}::text)
      )::text AS lock
    `;

    const now = new Date();

    // Count failed attempts across recent OTPs
    const recentAttempts = await tx.otpCode.aggregate({
      where: {
        phone,
        createdAt: {
          gte: new Date(
            now.getTime() - OTP_REQUEST_WINDOW
          ),
        },
      },
      _sum: {
        attempts: true,
      },
    });

    if (
      (recentAttempts._sum.attempts ?? 0) >=
      MAX_HOURLY_ATTEMPTS
    ) {
      throw new AppError(
        429,
        'Too many verification attempts. Try again later'
      );
    }

    // Find the latest valid OTP
    const otp = await tx.otpCode.findFirst({
      where: {
        phone,
        used: false,
        expiresAt: {
          gt: now,
        },
        attempts: {
          lt: MAX_OTP_ATTEMPTS,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (!otp) {
      return null;
    }

    // Verify the OTP
    const isValid = await bcrypt.compare(
      code,
      otp.codeHash
    );

    // Handle incorrect OTP
    if (!isValid) {
      const attempts = otp.attempts + 1;

      await tx.otpCode.update({
        where: {
          id: otp.id,
        },
        data: {
          attempts,
          used: attempts >= MAX_OTP_ATTEMPTS,
        },
      });

      return null;
    }

    // Check expiration again after comparison
    if (otp.expiresAt.getTime() <= Date.now()) {
      return null;
    }

    // Mark the OTP as consumed
    await tx.otpCode.update({
      where: {
        id: otp.id,
      },
      data: {
        used: true,
      },
    });

    // Find existing user or register a new customer
    return tx.user.upsert({
      where: {
        phone,
      },
      update: {},
      create: {
        phone,
      },
      select: {
        id: true,
        phone: true,
        name: true,
        firstName: true,
        lastName: true,
        city: true,
        role: true,
        isBlocked: true,
        offersOptIn: true,
        createdAt: true,
      },
    });
  }, { isolationLevel: 'ReadCommitted' });

  if (!user) {
    throw new AppError(400, 'Invalid or expired OTP');
  }

  if (user.isBlocked) {
    throw new AppError(403, 'Account blocked');
  }

  // Generate JWT access token
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    env.JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: '24h',
    }
  );

  // Determine if the customer completed registration
  const isProfileComplete = Boolean(
    user.firstName &&
    user.lastName &&
    user.city
  );

  return {
    token,
    user,
    isProfileComplete,
  };
}


// Fields returned when retrieving a profile
const profileSelect = {
  id: true,
  phone: true,
  name: true,
  firstName: true,
  lastName: true,
  city: true,
  role: true,
  isBlocked: true,
  offersOptIn: true,
  createdAt: true,
  updatedAt: true,
  interests: {
    select: {
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  },
} as const;

type UserProfile = Prisma.UserGetPayload<{
  select: typeof profileSelect;
}>;

// Format the profile response
function formatProfile(user: UserProfile) {
  return {
    ...user,
    interests: user.interests.map(
      (interest) => interest.category
    ),
    isProfileComplete: Boolean(
      user.firstName &&
      user.lastName &&
      user.city
    ),
  };
}

// Retrieve authenticated user
export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: profileSelect,
  });

  if (!user) {
    throw new AppError(404, 'User not found');
  }

  if (user.isBlocked) {
    throw new AppError(403, 'Account blocked');
  }

  return formatProfile(user);
}

// Retrieve available interest categories
export async function getInterests() {
  return prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: 'asc',
    },
  });
}

// Complete customer profile
export async function completeProfile(
  userId: string,
  data: ProfileInput
) {
  return prisma.$transaction(async (tx) => {
    // Remove duplicate category IDs
    const categoryIds = data.interests
      ? [...new Set(data.interests)]
      : undefined;

    // Validate the selected categories
    if (categoryIds !== undefined) {
      const categories = await tx.category.findMany({
        where: {
          id: {
            in: categoryIds,
          },
        },
        select: {
          id: true,
        },
      });

      if (categories.length !== categoryIds.length) {
        throw new AppError(
          400,
          'One or more categories are invalid'
        );
      }
    }

    // Update only active customer accounts
    const result = await tx.user.updateMany({
      where: {
        id: userId,
        role: 'CUSTOMER',
        isBlocked: false,
      },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        name: `${data.firstName} ${data.lastName}`,
        city: data.city,

        ...(data.offersOptIn !== undefined
          ? { offersOptIn: data.offersOptIn }
          : {}),
      },
    });

    if (result.count === 0) {
      throw new AppError(
        403,
        'Profile update not allowed'
      );
    }

    // Replace selected interests if provided
    if (categoryIds !== undefined) {
      await tx.usersInterests.deleteMany({
        where: {
          userId,
        },
      });

      if (categoryIds.length > 0) {
        await tx.usersInterests.createMany({
          data: categoryIds.map((categoryId) => ({
            userId,
            categoryId,
          })),
        });
      }
    }

    const user = await tx.user.findUniqueOrThrow({
      where: {
        id: userId,
      },
      select: profileSelect,
    });

    return formatProfile(user);
  });
}

