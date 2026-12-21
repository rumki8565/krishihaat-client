import type { TranslationKey } from "@/i18n/dictionaries";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BD_PHONE_PATTERN = /^(?:\+?88)?01[3-9]\d{8}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

// removes spaces and dashes, so "017-1234 5678" is accepted
export function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, "");
}

export function isValidBdPhone(value: string): boolean {
  return BD_PHONE_PATTERN.test(normalizePhone(value));
}
// brief: at least 6 characters, one uppercase and one lowercase letter
export function passwordRuleError(value: string): TranslationKey | null {
  if (value.length < 6) return "auth.err.passwordMin";
  if (!/[A-Z]/.test(value)) return "auth.err.passwordUpper";
  if (!/[a-z]/.test(value)) return "auth.err.passwordLower";
  return null;
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
