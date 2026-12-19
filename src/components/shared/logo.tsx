"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export function Logo(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label={t("brand.name")}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Leaf className="size-5" />
      </span>
      <span className="text-xl font-bold tracking-tight text-foreground">
        {t("brand.name")}
      </span>
    </Link>
  );
}
