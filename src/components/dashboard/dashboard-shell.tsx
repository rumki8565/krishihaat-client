"use client";

import { useState } from "react";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { SidebarBrand } from "@/components/dashboard/sidebar-brand";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { AuthGuard } from "@/components/shared/auth-guard";
import { useSession } from "@/lib/auth-client";
import { toRole } from "@/lib/roles";
import { cn } from "@/lib/utils";

function DashboardFrame({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element | null {
  const { data: session } = useSession();
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  // the guard above only renders this when a session exists
  if (!session) {
    return null;
  }
  const role = toRole(session.user.role);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r bg-card transition-[width] duration-200 lg:flex",
          collapsed ? "w-[4.5rem]" : "w-64",
        )}
      >
        <SidebarBrand collapsed={collapsed} />
        <SidebarNav role={role} collapsed={collapsed} />
      </aside>

      <MobileSidebar
        role={role}
        open={mobileOpen}
        onOpenChange={setMobileOpen}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar
          role={role}
          name={session.user.name}
          email={session.user.email}
          image={session.user.image}
          collapsed={collapsed}
          onToggleCollapse={(): void =>
            setCollapsed((current: boolean): boolean => !current)
          }
          onOpenMenu={(): void => setMobileOpen(true)}
        />
        <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <AuthGuard allowedRoles={["user", "operator", "admin"]}>
      <DashboardFrame>{children}</DashboardFrame>
    </AuthGuard>
  );
}
