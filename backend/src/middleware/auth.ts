import type { Request, Response, NextFunction } from "express";

import jwt, { type JwtPayload } from "jsonwebtoken";

import { env } from "@/config/env.js";
import { prisma } from "@/lib/prisma.js";
import { AppError } from "@/utils/AppError.js";

import type { Role } from "@/generated/prisma/client.js";

// Authenticated user
export interface AuthUser {
  id: string;
  role: Role;
  sessionId: string;
}

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

// Authentication middleware
export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    throw new AppError(401, "Not authenticated");
  }

  const match = authorization.match(/^Bearer +(\S+)$/i);

  if (!match || !match[1]) {
    throw new AppError(401, "Invalid authorization header");
  }

  const token = match[1];

  let payload: string | JwtPayload;

  // Verify JWT
  try {
    payload = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    throw new AppError(401, "Invalid or expired token");
  }

  // Validate JWT payload
  if (
    typeof payload !== "object" ||
    typeof payload.id !== "string" ||
    !payload.id.trim() ||
    typeof payload.sid !== "string" ||
    !payload.sid.trim() ||
    payload.type !== "access" ||
    typeof payload.exp !== "number"
  ) {
    throw new AppError(401, "Invalid token payload");
  }

  // Find authenticated session and its owner
  const session = await prisma.session.findFirst({
    where: {
      id: payload.sid,
      userId: payload.id,
    },
    select: {
      id: true,
      expiresAt: true,
      revokedAt: true,

      user: {
        select: {
          id: true,
          role: true,
          isBlocked: true,
        },
      },
    },
  });

  // Validate session existence
  if (!session) {
    throw new AppError(401, "Session not found");
  }

  // Validate session status
  if (session.revokedAt) {
    throw new AppError(401, "Session revoked");
  }

  // Validate session expiration
  if (session.expiresAt.getTime() <= Date.now()) {
    throw new AppError(401, "Session expired");
  }

  // Validate account status
  if (session.user.isBlocked) {
    throw new AppError(403, "Account blocked");
  }

  // Attach authenticated user and session
  req.user = {
    id: session.user.id,
    role: session.user.role,
    sessionId: session.id,
  };

  next();
}

// Role-based authorization
export const requireRole =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError(401, "Not authenticated");
    }

    if (!roles.includes(req.user.role)) {
      throw new AppError(403, "Forbidden");
    }

    next();
  };
