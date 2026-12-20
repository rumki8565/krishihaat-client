"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { useLanguage } from "@/components/providers/language-provider";

export function SidebarBrand({
  collapsed,
}: {
  collapsed: boolean;
}): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <div className="flex h-16 shrink-0 items-center border-b px-4">
      {collapsed ? (
        <Link
          href="/"
          aria-label={t("brand.name")}
          className="mx-auto flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"
        >
          <Leaf className="size-5" />
        </Link>
      ) : (
        <Logo />
      )}
    </div>
  );
}
