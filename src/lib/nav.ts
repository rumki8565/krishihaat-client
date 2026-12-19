import type { TranslationKey } from "@/i18n/dictionaries";

export interface NavItem {
  href: string;
  label: TranslationKey;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "nav.home" },
  { href: "/batches", label: "nav.batches" },
  { href: "/ai-assistant", label: "nav.ai" },
  { href: "/about", label: "nav.about" },
];

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
