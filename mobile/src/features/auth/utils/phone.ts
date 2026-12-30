export function isValidAlgerianPhone(
  phone: string,
): boolean {
  return /^[567]\d{8}$/.test(phone);
}

export function toInternationalPhone(
  phone: string,
): string {
  return `+213${phone}`;
}