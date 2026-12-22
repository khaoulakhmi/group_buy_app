import { rateLimit } from "express-rate-limit";

const FIFTEEN_MINUTES = 15 * 60 * 1000;

// Limit OTP requests per IP address
export const requestOtpLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: 10,

  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    error: "Too many OTP requests. Try again later",
  },
});

// Limit OTP verification attempts per IP address
export const verifyOtpLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: 30,

  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    error: "Too many verification requests. Try again later",
  },
});

// Limit refresh token requests per IP address
export const refreshTokenLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: 60,

  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    error: "Too many refresh requests. Try again later",
  },
});
