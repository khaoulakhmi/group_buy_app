export const OTP_LENGTH = 6;

export type OtpTiming = {
  expiresIn: number;
  resendAfter: number;
};

export const DEFAULT_OTP_TIMING: OtpTiming = {
  expiresIn: 300,
  resendAfter: 60,
};

export function isValidOtp(code: string): boolean {
  return /^\d{6}$/.test(code);
}

export function createOtpDeadlines(
  timing: OtpTiming = DEFAULT_OTP_TIMING,
) {
  const now = Date.now();

  return {
    expiresAt: now + timing.expiresIn * 1000,
    resendAt: now + timing.resendAfter * 1000,
  };
}

export function formatCountdown(seconds: number): string {
  const minutes = Math.floor(seconds / 60);

  const remainingSeconds = seconds % 60;

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(remainingSeconds).padStart(2, "0")
  );
}