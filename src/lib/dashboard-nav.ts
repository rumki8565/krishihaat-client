import {
  CreditCard,
  Layers,
  LayoutDashboard,
  Package,
  PlusCircle,
  Receipt,
  ShoppingBag,
  Sprout,
  UserCircle,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/i18n/dictionaries";
import type { UserRole } from "@/lib/roles";

export interface DashboardNavItem {
  href: string;
  label: TranslationKey;
  Icon: LucideIcon;
}

export const DASHBOARD_NAV: Record<UserRole, DashboardNavItem[]> = {
  user: [
    {
      href: "/dashboard/user",
      label: "dash.nav.overview",
      Icon: LayoutDashboard,
    },
    {
      href: "/dashboard/user/orders",
      label: "dash.nav.orders",
      Icon: ShoppingBag,
    },
    {
      href: "/dashboard/user/payments",
      label: "dash.nav.payments",
      Icon: CreditCard,
    },
    { href: "/dashboard/profile", label: "dash.nav.profile", Icon: UserCircle },
  ],
  operator: [
    {
      href: "/dashboard/operator",
      label: "dash.nav.overview",
      Icon: LayoutDashboard,
    },
    {
      href: "/dashboard/operator/add-batch",
      label: "dash.nav.addBatch",
      Icon: PlusCircle,
    },
    {
      href: "/dashboard/operator/my-batches",
      label: "dash.nav.myBatches",
      Icon: Package,
    },
    { href: "/dashboard/profile", label: "dash.nav.profile", Icon: UserCircle },
  ],
  admin: [
    {
      href: "/dashboard/admin",
      label: "dash.nav.overview",
      Icon: LayoutDashboard,
    },
    { href: "/dashboard/admin/crops", label: "dash.nav.crops", Icon: Sprout },
    { href: "/dashboard/admin/users", label: "dash.nav.users", Icon: Users },
    {
      href: "/dashboard/admin/batches",
      label: "dash.nav.batches",
      Icon: Layers,
    },
    {
      href: "/dashboard/admin/transactions",
      label: "dash.nav.transactions",
      Icon: Receipt,
    },
    { href: "/dashboard/profile", label: "dash.nav.profile", Icon: UserCircle },
  ],
};

// the Overview link matches only its own page; the others also match their sub-pages
// (for example /dashboard/operator/my-batches/<id> keeps "My Batches" highlighted)
export function isNavActive(
  pathname: string,
  href: string,
  role: UserRole,
): boolean {
  if (href === `/dashboard/${role}`) {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
