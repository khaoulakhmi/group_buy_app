import { randomBytes, createHash } from "node:crypto";
import jwt from "jsonwebtoken";

import { env } from "../../config/env.js";
import { AppError } from "../../utils/AppError.js";
import { prisma } from "../../lib/prisma.js";

import type { Prisma, Role } from "../../generated/prisma/client.js";

// Token configuration
const ACCESS_TOKEN_EXPIRATION = 15 * 60;

const SESSION_EXPIRATION = 30 * 24 * 60 * 60 * 1000;

// Generate access token
export function generateAccessToken(
  userId: string,
  role: Role,
  sessionId: string,
  sessionExpiresAt: Date,
) {
  const now = Math.floor(Date.now() / 1000);

  const expiresAt = Math.min(
    now + ACCESS_TOKEN_EXPIRATION,
    Math.floor(sessionExpiresAt.getTime() / 1000),
  );

  if (expiresAt <= now) {
    throw new AppError(401, "Session expired");
  }

  const accessToken = jwt.sign(
    {
      id: userId,
      role,
      sid: sessionId,
      type: "access",
      iat: now,
      exp: expiresAt,
    },
    env.JWT_SECRET,
    {
      algorithm: "HS256",
      jwtid: randomBytes(16).toString("hex"),
    },
  );

  return {
    accessToken,
    accessTokenExpiresIn: expiresAt - now,
  };
}

// Generate a random refresh token
export function generateRefreshToken(): string {
  return randomBytes(32).toString("hex");
}

// Hash refresh token before database storage
export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// Create a new authenticated session
export async function createSession(
  tx: Prisma.TransactionClient,
  userId: string,
  role: Role,
) {
  const refreshToken = generateRefreshToken();

  const tokenHash = hashRefreshToken(refreshToken);

  const expiresAt = new Date(Date.now() + SESSION_EXPIRATION);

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
    session.expiresAt,
  );

  return {
    ...access,
    refreshToken,
    sessionExpiresAt: session.expiresAt,
  };
}

// Rotate refresh token and generate a new token pair
export async function rotateRefreshToken(refreshToken: string) {
  const tokenHash = hashRefreshToken(refreshToken);

  const result = await prisma.$transaction(
    async (tx) => {
      // Find the submitted refresh token
      const existingToken = await tx.refreshToken.findUnique({
        where: {
          tokenHash,
        },
        select: {
          id: true,
          sessionId: true,
        },
      });

      if (!existingToken) {
        return null;
      }

      // Lock the session to prevent concurrent rotation
      await tx.$queryRaw`
        SELECT "id"
        FROM "Session"
        WHERE "id" = ${existingToken.sessionId}
        FOR UPDATE
      `;

      // Reload token after acquiring the lock
      const storedToken = await tx.refreshToken.findUnique({
        where: {
          id: existingToken.id,
        },
        include: {
          session: {
            include: {
              user: {
                select: {
                  id: true,
                  role: true,
                  isBlocked: true,
                },
              },
            },
          },
        },
      });

      if (!storedToken) {
        return null;
      }

      const { session } = storedToken;
      const now = new Date();

      // Reject expired or revoked sessions
      if (session.revokedAt || session.expiresAt <= now) {
        return null;
      }

      // Detect refresh token reuse
      if (storedToken.usedAt) {
        await tx.session.update({
          where: {
            id: session.id,
          },
          data: {
            revokedAt: now,
          },
        });

        return null;
      }

      // Reject and revoke blocked accounts' sessions
      if (session.user.isBlocked) {
        await tx.session.update({
          where: {
            id: session.id,
          },
          data: {
            revokedAt: now,
          },
        });

        return null;
      }

      // Generate replacement refresh token
      const newRefreshToken = generateRefreshToken();

      const newTokenHash = hashRefreshToken(newRefreshToken);

      // Mark the previous token as consumed
      await tx.refreshToken.update({
        where: {
          id: storedToken.id,
        },
        data: {
          usedAt: now,
        },
      });

      // Store the replacement token hash
      await tx.refreshToken.create({
        data: {
          sessionId: session.id,
          tokenHash: newTokenHash,
        },
      });

      // Update session activity
      await tx.session.update({
        where: {
          id: session.id,
        },
        data: {
          lastUsedAt: now,
        },
      });

      // Generate new access token
      const access = generateAccessToken(
        session.user.id,
        session.user.role,
        session.id,
        session.expiresAt,
      );

      return {
        ...access,
        refreshToken: newRefreshToken,
        sessionExpiresAt: session.expiresAt,
      };
    },
    {
      isolationLevel: "ReadCommitted",
    },
  );

  // Throw outside the transaction so revocations persist
  if (!result) {
    throw new AppError(401, "Invalid or expired session");
  }

  return result;
}

// Revoke the current session
export async function revokeSession(userId: string, sessionId: string) {
  await prisma.session.updateMany({
    where: {
      id: sessionId,
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  return {
    ok: true,
  };
}

// Revoke all sessions belonging to the user
export async function revokeAllSessions(userId: string) {
  await prisma.session.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  return {
    ok: true,
  };
}
