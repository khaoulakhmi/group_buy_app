import { z } from "zod";

// Algerian mobile phone number
export const phoneSchema = z
  .string()
  .trim()
  .transform((value) => {
    const phone = value.replace(/[\s()-]/g, "");

    if (phone.startsWith("+213")) {
      return "0" + phone.slice(4);
    }

    return phone;
  })
  .pipe(z.string().regex(/^0[567]\d{8}$/, "Invalid Algerian mobile number"));

// Request OTP
export const requestOtpSchema = z
  .object({
    phone: phoneSchema,
  })
  .strict();

// Verify OTP
export const verifyOtpSchema = z
  .object({
    phone: phoneSchema,
    code: z.string().regex(/^\d{6}$/, "OTP must contain exactly 6 digits"),
  })
  .strict();

// Complete customer profile

export const profileSchema = z
  .object({
    firstName: z.string().trim().min(1).max(80),

    lastName: z.string().trim().min(1).max(80),

    city: z.string().trim().min(1).max(100),

    interests: z
      .array(z.string().trim().min(1).max(100))
      .max(6)
      .optional(),

    offersOptIn: z.boolean().optional(),
  })
  .strict();


// Refresh token validation
export const refreshTokenSchema = z
  .object({
    refreshToken: z.string().regex(
      /^[a-f0-9]{64}$/,
      'Invalid refresh token format'
    ),
  })
  .strict();

export type RefreshTokenInput = z.infer<
  typeof refreshTokenSchema
>;

// TypeScript types
export type RequestOtpInput = z.infer<typeof requestOtpSchema>;

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

export type ProfileInput = z.infer<typeof profileSchema>;
