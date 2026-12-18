"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

export function LanguageToggle(): React.JSX.Element {
  const { language, setLanguage, t } = useLanguage();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={t("lang.toggle")}
      title={t("lang.toggle")}
      onClick={(): void => setLanguage(language === "en" ? "bn" : "en")}
    >
      {language === "en" ? "বাংলা" : "English"}
    </Button>
  );
}
