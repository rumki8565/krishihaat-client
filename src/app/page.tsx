"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useLanguage } from "@/components/providers/language-provider";
import Link from "next/link";

export default function HomePage(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-bold text-primary">{t("brand.name")}</h1>
      <p className="text-muted-foreground">{t("brand.tagline")}</p>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <LanguageToggle />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={(): string | number => toast.success(t("nav.home"))}>
          {t("nav.home")}
        </Button>
        <Button variant="outline" asChild>
          <Link href="/login">{t("nav.login")}</Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link href="/register">{t("nav.register")}</Link>
        </Button>
      </div>
    </main>
  );
}
