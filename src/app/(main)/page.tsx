"use client";

import { useLanguage } from "@/components/providers/language-provider";

export default function HomePage(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-4xl font-bold text-primary">{t("brand.name")}</h1>
      <p className="text-muted-foreground">{t("brand.tagline")}</p>
    </main>
  );
}
