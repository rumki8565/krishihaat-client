export const USER_ROLES = ["user", "operator", "admin"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export function toRole(value: unknown): UserRole {
  return value === "operator" || value === "admin" ? value : "user";
}

export function getDashboardPath(role: UserRole): string {
  return `/dashboard/${role}`;
}

// only allow redirects to pages inside this site
export function safeRedirectPath(value: string | null): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return null;
  }
  return value;
}
