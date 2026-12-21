"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { FarmIllustration } from "@/components/shared/farm-illustration";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

export function NotFoundContent(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-14 text-center sm:py-20">
      <FarmIllustration className="w-full max-w-md" />
      <p className="text-7xl font-bold leading-none tracking-tight text-primary sm:text-8xl">
        404
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {t("notFound.title")}
      </h1>
      <p className="max-w-xl leading-relaxed text-muted-foreground">
        {t("notFound.text")}
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Button size="lg" asChild>
          <Link href="/">
            <Home className="size-5" />
            {t("dash.backHome")}
          </Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="/batches">{t("hero.browse")}</Link>
        </Button>
      </div>
    </main>
  );
}
