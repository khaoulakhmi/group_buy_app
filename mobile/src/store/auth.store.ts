import { create } from "zustand";

import type {
  VerifyOtpResponse,
} from "@/features/auth/api/auth.types";

type AuthState = {
  session: VerifyOtpResponse | null;

  setSession: (
    session: VerifyOtpResponse,
  ) => void;

  clearSession: () => void;
};

export const useAuthStore = create<AuthState>(
  (set) => ({
    session: null,

    setSession: (session) => {
      set({ session });
    },

    clearSession: () => {
      set({ session: null });
    },
  }),
);