"use client";

import Link from "next/link";
import { Home, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { DashboardUserMenu } from "@/components/dashboard/dashboard-user-menu";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import type { UserRole } from "@/lib/roles";

interface DashboardTopbarProps {
  role: UserRole;
  name: string;
  email: string;
  image: string | null | undefined;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenMenu: () => void;
}

export function DashboardTopbar({
  role,
  name,
  email,
  image,
  collapsed,
  onToggleCollapse,
  onOpenMenu,
}: DashboardTopbarProps): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={t("dash.menu.open")}
          onClick={onOpenMenu}
        >
          <Menu className="size-5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden lg:inline-flex"
          aria-label={
            collapsed ? t("dash.sidebar.expand") : t("dash.sidebar.collapse")
          }
          aria-expanded={!collapsed}
          onClick={onToggleCollapse}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-5" />
          ) : (
            <PanelLeftClose className="size-5" />
          )}
        </Button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <Button variant="outline" size="sm" asChild>
          <Link href="/" aria-label={t("dash.backHome")}>
            <Home className="size-4" />
            <span className="hidden sm:inline">{t("dash.backHome")}</span>
          </Link>
        </Button>
        <ThemeToggle />
        <LanguageToggle />
        <DashboardUserMenu
          name={name}
          email={email}
          image={image}
          role={role}
        />
      </div>
    </header>
  );
}
