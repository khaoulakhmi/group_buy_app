
import { randomBytes, createHash } from 'node:crypto';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env.js';
import { AppError } from '../../utils/AppError.js';

import type {
  Prisma,
  Role,
} from '../../generated/prisma/client.js';

// Token configuration
const ACCESS_TOKEN_EXPIRATION = 15 * 60;

const SESSION_EXPIRATION =
  30 * 24 * 60 * 60 * 1000;

// Generate access token
export function generateAccessToken(
  userId: string,
  role: Role,
  sessionId: string,
  sessionExpiresAt: Date
) {
  const now = Math.floor(Date.now() / 1000);

  const expiresAt = Math.min(
    now + ACCESS_TOKEN_EXPIRATION,
    Math.floor(sessionExpiresAt.getTime() / 1000)
  );

  if (expiresAt <= now) {
    throw new AppError(401, 'Session expired');
  }

  const accessToken = jwt.sign(
    {
      id: userId,
      role,
      sid: sessionId,
      type: 'access',
      iat: now,
      exp: expiresAt,
    },
    env.JWT_SECRET,
    {
      algorithm: 'HS256',
    }
  );

  return {
    accessToken,
    accessTokenExpiresIn: expiresAt - now,
  };
}

// Generate a random refresh token
export function generateRefreshToken(): string {
  return randomBytes(32).toString('hex');
}

// Hash refresh token before database storage
export function hashRefreshToken(
  token: string
): string {
  return createHash('sha256')
    .update(token)
    .digest('hex');
}

// Create a new authenticated session
export async function createSession(
  tx: Prisma.TransactionClient,
  userId: string,
  role: Role
) {
  const refreshToken = generateRefreshToken();

  const tokenHash = hashRefreshToken(refreshToken);

  const expiresAt = new Date(
    Date.now() + SESSION_EXPIRATION
  );

  const session = await tx.session.create({
    data: {
      userId,
      expiresAt,

      refreshTokens: {
        create: {
          tokenHash,
        },
      },
    },
    select: {
      id: true,
      expiresAt: true,
    },
  });

  const access = generateAccessToken(
    userId,
    role,
    session.id,
    session.expiresAt
  );

  return {
    ...access,
    refreshToken,
    sessionExpiresAt: session.expiresAt,
  };
}
