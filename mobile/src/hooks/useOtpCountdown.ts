import { useEffect, useState } from "react";

export function useOtpCountdown(
  resendAt: number,
  expiresAt: number,
) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const resendSeconds = Math.max(
    0,
    Math.ceil((resendAt - now) / 1000),
  );

  const expiresSeconds = Math.max(
    0,
    Math.ceil((expiresAt - now) / 1000),
  );

  return {
    resendSeconds,
    expiresSeconds,

    canResend: resendSeconds === 0,

    isExpired: expiresSeconds === 0,
  };
}