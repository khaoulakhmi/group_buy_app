import { useMutation } from "@tanstack/react-query";

import {
  requestOtp,
  verifyOtp,
  logout,
} from "@/features/auth/api/auth.api";

export function useRequestOtp() {
  return useMutation({
    mutationKey: ["auth", "request-otp"],

    mutationFn: requestOtp,

    gcTime: 0,
  });
}

export function useVerifyOtp() {
  return useMutation({
    mutationKey: ["auth", "verify-otp"],

    mutationFn: verifyOtp,

    gcTime: 0,
  });
}

export function useLogout() {
  return useMutation({
    mutationKey: ["auth", "logout"],

    mutationFn: logout,

    gcTime: 0,
  });
}