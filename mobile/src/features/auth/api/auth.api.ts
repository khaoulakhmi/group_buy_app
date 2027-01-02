import { api } from "@/lib/api";

import type {
  RequestOtpPayload,
  RequestOtpResponse,
  VerifyOtpPayload,
  VerifyOtpResponse,
  LogoutResponse,
} from "./auth.types";

export async function requestOtp(
  payload: RequestOtpPayload,
): Promise<RequestOtpResponse> {
  const response =
    await api.post<RequestOtpResponse>(
      "/auth/request-otp",
      payload,
    );

  return response.data;
}

export async function verifyOtp(
  payload: VerifyOtpPayload,
): Promise<VerifyOtpResponse> {
  const response =
    await api.post<VerifyOtpResponse>(
      "/auth/verify-otp",
      payload,
    );

  return response.data;
}

export async function logout(
  accessToken: string,
): Promise<LogoutResponse> {
  const response =
    await api.post<LogoutResponse>(
      "/auth/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

  return response.data;
}