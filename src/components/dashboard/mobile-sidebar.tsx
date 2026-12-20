"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { Logo } from "@/components/shared/logo";
import { useLanguage } from "@/components/providers/language-provider";
import type { UserRole } from "@/lib/roles";

interface MobileSidebarProps {
  role: UserRole;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebar({
  role,
  open,
  onOpenChange,
}: MobileSidebarProps): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-72 gap-0 p-0">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="sr-only">{t("dash.nav.label")}</SheetTitle>
          <Logo />
        </SheetHeader>
        <SidebarNav
          role={role}
          collapsed={false}
          onNavigate={(): void => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  );
}
