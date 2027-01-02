const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_URL is not configured",
  );
}

if (!__DEV__ && !apiUrl.startsWith("https://")) {
  throw new Error(
    "Production API must use HTTPS",
  );
}

export const env = {
  API_URL: apiUrl.replace(/\/+$/, ""),
} as const;