import type { TranslationKey } from "@/i18n/dictionaries";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BD_PHONE_PATTERN = /^(?:\+?88)?01[3-9]\d{8}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isValidBdPhone(value: string): boolean {
  return BD_PHONE_PATTERN.test(value.trim());
}

// brief: at least 6 characters, one uppercase and one lowercase letter
export function passwordRuleError(value: string): TranslationKey | null {
  if (value.length < 6) return "auth.err.passwordMin";
  if (!/[A-Z]/.test(value)) return "auth.err.passwordUpper";
  if (!/[a-z]/.test(value)) return "auth.err.passwordLower";
  return null;
}
