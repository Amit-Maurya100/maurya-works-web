export const PHONE_DIGITS = 10;

export function isValidPhone(phone: string): boolean {
  return /^\d{10}$/.test(phone);
}

export function sanitizePhoneInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, PHONE_DIGITS);
}
