
import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import jwt, { type JwtPayload } from 'jsonwebtoken';

import { env } from '@/config/env.js';
import { prisma } from '@/lib/prisma.js';
import { AppError } from '@/utils/AppError.js';

import type { Role } from '@/generated/prisma/client.js';

// Authenticated user
export interface AuthUser {
  id: string;
  role: Role;
}

// Extend the Express Request type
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
  next: NextFunction
) {
  const authorization = req.headers.authorization;

  // Validate Authorization header
  if (!authorization) {
    throw new AppError(401, 'Not authenticated');
  }

  const match = authorization.match(
    /^Bearer +(\S+)$/i
  );

  if (!match || !match[1]) {
    throw new AppError(
      401,
      'Invalid authorization header'
    );
  }

  const token = match[1];

  let payload: string | JwtPayload;

  // Verify JWT signature and expiration
  try {
    payload = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ['HS256'],
    });
  } catch {
    throw new AppError(
      401,
      'Invalid or expired token'
    );
  }

  // Validate JWT payload
  if (
    typeof payload !== 'object' ||
    typeof payload.id !== 'string' ||
    !payload.id.trim() ||
    typeof payload.exp !== 'number'
  ) {
    throw new AppError(401, 'Invalid token payload');
  }

  // Retrieve current user from the database
  const user = await prisma.user.findUnique({
    where: {
      id: payload.id,
    },
    select: {
      id: true,
      role: true,
      isBlocked: true,
    },
  });

  // Check if the account still exists
  if (!user) {
    throw new AppError(401, 'Account not found');
  }

  // Check if the account is blocked
  if (user.isBlocked) {
    throw new AppError(403, 'Account blocked');
  }

  // Attach authenticated user to the request
  req.user = {
    id: user.id,
    role: user.role,
  };

  next();
}

// Role-based authorization middleware
export const requireRole =
  (...roles: Role[]) =>
  (
    req: Request,
    _res: Response,
    next: NextFunction
  ) => {
    if (!req.user) {
      throw new AppError(401, 'Not authenticated');
    }

    if (!roles.includes(req.user.role)) {
      throw new AppError(403, 'Forbidden');
    }

    next();
  };
