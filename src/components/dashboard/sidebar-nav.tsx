"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import {
  DASHBOARD_NAV,
  isNavActive,
  type DashboardNavItem,
} from "@/lib/dashboard-nav";
import type { UserRole } from "@/lib/roles";

interface SidebarNavProps {
  role: UserRole;
  collapsed: boolean;
  onNavigate?: () => void;
}

export function SidebarNav({
  role,
  collapsed,
  onNavigate,
}: SidebarNavProps): React.JSX.Element {
  const pathname: string = usePathname();
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t("dash.nav.label")}
      className="flex flex-1 flex-col gap-1 overflow-y-auto p-3"
    >
      {DASHBOARD_NAV[role].map(({ href, label, Icon }: DashboardNavItem) => {
        const active: boolean = isNavActive(pathname, href, role);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            title={collapsed ? t(label) : undefined}
            aria-label={collapsed ? t(label) : undefined}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md py-2.5 text-sm font-medium transition-colors",
              collapsed ? "justify-center px-0" : "px-3",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-5 shrink-0" />
            {collapsed ? null : <span className="truncate">{t(label)}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
