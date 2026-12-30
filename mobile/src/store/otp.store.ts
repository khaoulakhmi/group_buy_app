import { create } from "zustand";

import {
  createOtpDeadlines,
  type OtpTiming,
} from "../features/auth/utils/otp";

type OtpChallenge = {
  phone: string;
  expiresAt: number;
  resendAt: number;
};

type OtpState = {
  challenge: OtpChallenge | null;

  beginChallenge: (
    phone: string,
    timing?: OtpTiming,
  ) => void;

  clearChallenge: () => void;
};

export const useOtpStore = create<OtpState>((set) => ({
  challenge: null,

  beginChallenge: (phone, timing) => {
    set({
      challenge: {
        phone,
        ...createOtpDeadlines(timing),
      },
    });
  },

  clearChallenge: () => {
    set({
      challenge: null,
    });
  },
}));