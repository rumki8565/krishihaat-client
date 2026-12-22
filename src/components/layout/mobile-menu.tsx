"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, isActivePath } from "@/lib/nav";

export function MobileMenu({
  isLoggedIn,
}: {
  isLoggedIn: boolean;
}): React.JSX.Element {
  const [open, setOpen] = useState<boolean>(false);
  const pathname: string = usePathname();
  const { t } = useLanguage();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={t("nav.menu")}
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-72 gap-0 p-0">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="sr-only">{t("nav.main")}</SheetTitle>
          <Logo />
        </SheetHeader>

        <nav aria-label={t("nav.main")} className="flex flex-col gap-1 p-3">
          {NAV_ITEMS.map((item) => {
            const active: boolean = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(): void => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        <Separator />

        <div className="flex items-center gap-2 p-4">
          <ThemeToggle />
          <LanguageToggle />
        </div>

        {isLoggedIn ? null : (
          <div className="flex flex-col gap-2 px-4 pb-4">
            <Button variant="outline" asChild>
              <Link href="/login" onClick={(): void => setOpen(false)}>
                {t("nav.login")}
              </Link>
            </Button>
            <Button asChild>
              <Link href="/register" onClick={(): void => setOpen(false)}>
                {t("nav.register")}
              </Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
