"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, LogOut, UserCircle } from "lucide-react";
import { toast } from "sonner";
import { getInitials } from "@/components/layout/user-menu";
import { RoleBadge } from "@/components/shared/role-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/components/providers/language-provider";
import { signOut } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/token";
import type { UserRole } from "@/lib/roles";

interface DashboardUserMenuProps {
  name: string;
  email: string;
  image: string | null | undefined;
  role: UserRole;
}

export function DashboardUserMenu({
  name,
  email,
  image,
  role,
}: DashboardUserMenuProps): React.JSX.Element {
  const router = useRouter();
  const { t } = useLanguage();

  async function handleLogout(): Promise<void> {
    await signOut();
    clearCachedToken();
    toast.success(t("toast.loggedOut"));
    router.push("/");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("nav.account")}
        className="flex items-center gap-2 rounded-full p-1 outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 md:pr-3"
      >
        <Avatar className="size-9 border">
          <AvatarImage src={image ?? undefined} alt={name} />
          <AvatarFallback className="bg-secondary text-sm font-semibold text-secondary-foreground">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <span className="hidden flex-col items-start gap-0.5 text-left md:flex">
          <span className="max-w-40 truncate text-sm font-semibold leading-none">
            {name}
          </span>
          <RoleBadge role={role} />
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="space-y-1.5 font-normal">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
          <RoleBadge role={role} />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard/profile" className="cursor-pointer">
            <UserCircle className="size-4" />
            {t("dash.nav.profile")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/" className="cursor-pointer">
            <Home className="size-4" />
            {t("dash.backHome")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={handleLogout} className="cursor-pointer">
          <LogOut className="size-4" />
          {t("nav.logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
