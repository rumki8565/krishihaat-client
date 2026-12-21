import type { TranslationKey } from "@/i18n/dictionaries";
import { CATEGORY_OPTIONS } from "@/lib/batch-query";

// the translated name of a crop category (or null for an unknown one)
export function categoryLabelKey(category: string): TranslationKey | null {
  const option = CATEGORY_OPTIONS.find((item) => item.value === category);
  return option ? option.label : null;
}
