export function normalizeDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x0660)
    )
    .replace(/[۰-۹]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x06f0)
    );
}

export function digitsOnly(value: string): string {
  return normalizeDigits(value).replace(/\D/g, "");
}

export function normalizePhoneInput(
  value: string,
): string {
  const normalized = normalizeDigits(value).trim();

  let digits = digitsOnly(normalized);

  if (normalized.startsWith("+213")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("00213")) {
    digits = digits.slice(5);
  } else if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  return digits.slice(0, 9);
}