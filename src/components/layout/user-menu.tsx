"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RoleBadge } from "@/components/shared/role-badge";
import { useLanguage } from "@/components/providers/language-provider";
import { signOut } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/token";
import { getDashboardPath, type UserRole } from "@/lib/roles";

interface UserMenuProps {
  name: string;
  email: string;
  image: string | null | undefined;
  role: UserRole;
}

export function getInitials(name: string): string {
  const letters: string = name
    .split(" ")
    .filter((part: string): boolean => part.length > 0)
    .slice(0, 2)
    .map((part: string): string => part.charAt(0).toUpperCase())
    .join("");
  return letters.length > 0 ? letters : "U";
}

export function UserMenu({
  name,
  email,
  image,
  role,
}: UserMenuProps): React.JSX.Element {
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
        className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <Avatar className="size-9 border">
          <AvatarImage src={image ?? undefined} alt={name} />
          <AvatarFallback className="bg-secondary text-sm font-semibold text-secondary-foreground">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="space-y-1.5 font-normal">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
          <RoleBadge role={role} />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={getDashboardPath(role)} className="cursor-pointer">
            <LayoutDashboard className="size-4" />
            {t("nav.dashboard")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handleLogout} className="cursor-pointer">
          <LogOut className="size-4" />
          {t("nav.logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
