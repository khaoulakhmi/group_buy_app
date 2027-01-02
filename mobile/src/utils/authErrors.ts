import { isAxiosError } from "axios";

type AuthOperation =
  | "request"
  | "verify"
  | "logout";

export function getAuthErrorKey(
  error: unknown,
  operation: AuthOperation,
): string {
  if (!isAxiosError(error)) {
    return "errors.unexpected";
  }

  if (
    error.code === "ECONNABORTED" ||
    error.code === "ETIMEDOUT"
  ) {
    return "errors.timeout";
  }

  if (!error.response) {
    return "errors.network";
  }

  const status = error.response.status;

  switch (status) {
    case 400:
      return operation === "verify"
        ? "auth.invalidOtp"
        : operation === "request"
          ? "auth.invalidPhone"
          : "errors.unexpected";

    case 401:
      return "errors.sessionExpired";

    case 403:
      return "errors.accountBlocked";

    case 429:
      return "errors.rateLimited";

    case 503:
      return "errors.smsUnavailable";

    default:
      return "errors.unexpected";
  }
}