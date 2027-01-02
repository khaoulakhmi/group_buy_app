export type Role =
  | "CUSTOMER"
  | "SELLER"
  | "ADMIN";

export type AuthUser = {
  id: string;

  phone: string;
  name: string | null;

  firstName: string | null;
  lastName: string | null;
  city: string | null;

  role: Role;

  isBlocked: boolean;
  offersOptIn: boolean;

  createdAt: string;
};

export type RequestOtpPayload = {
  phone: string;
};

export type RequestOtpResponse = {
  ok: boolean;
  expiresIn: number;
  resendAfter: number;
};

export type VerifyOtpPayload = {
  phone: string;
  code: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;

  accessTokenExpiresIn: number;
  sessionExpiresAt: string;
};

export type VerifyOtpResponse = AuthTokens & {
  user: AuthUser;
  isProfileComplete: boolean;
};

export type LogoutResponse = {
  ok: boolean;
};