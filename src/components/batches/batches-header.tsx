"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function BatchesHeader(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <section className="border-b bg-gradient-to-b from-secondary/70 to-background">
      <div className="mx-auto max-w-7xl space-y-3 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("batches.title")}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t("batches.subtitle")}
        </p>
      </div>
    </section>
  );
}
