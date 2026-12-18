export const LANGUAGES = ["en", "bn"] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_COOKIE = "kh-lang";

export function isLanguage(value: string | undefined): value is Language {
  return value === "en" || value === "bn";
}

const en = {
  "brand.name": "KrishiHaat",
  "brand.tagline": "Straight from the farm to your home",

  "nav.home": "Home",
  "nav.batches": "Harvest Batches",
  "nav.ai": "AI Assistant",
  "nav.about": "About",
  "nav.login": "Login",
  "nav.register": "Register",
  "nav.dashboard": "Dashboard",
  "nav.logout": "Logout",

  "common.loading": "Loading...",
  "common.save": "Save",
  "common.cancel": "Cancel",
  "common.delete": "Delete",
  "common.search": "Search",

  "theme.toggle": "Switch theme",
  "lang.toggle": "Switch language",
};

export type TranslationKey = keyof typeof en;

const bn: Record<TranslationKey, string> = {
  "brand.name": "কৃষিহাট",
  "brand.tagline": "খামার থেকে সরাসরি আপনার ঘরে",

  "nav.home": "হোম",
  "nav.batches": "হার্ভেস্ট ব্যাচ",
  "nav.ai": "এআই সহকারী",
  "nav.about": "আমাদের সম্পর্কে",
  "nav.login": "লগইন",
  "nav.register": "রেজিস্টার",
  "nav.dashboard": "ড্যাশবোর্ড",
  "nav.logout": "লগআউট",

  "common.loading": "লোড হচ্ছে...",
  "common.save": "সংরক্ষণ করুন",
  "common.cancel": "বাতিল",
  "common.delete": "মুছে ফেলুন",
  "common.search": "খুঁজুন",

  "theme.toggle": "থিম পরিবর্তন করুন",
  "lang.toggle": "ভাষা পরিবর্তন করুন",
};

export const dictionaries: Record<Language, Record<TranslationKey, string>> = {
  en,
  bn,
};
