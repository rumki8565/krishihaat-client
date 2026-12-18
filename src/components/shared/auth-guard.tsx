"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { PageLoader } from "@/components/shared/page-loader";
import { useLanguage } from "@/components/providers/language-provider";
import { getDashboardPath, toRole, type UserRole } from "@/lib/roles";

interface AuthGuardProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}

export function AuthGuard({
  allowedRoles,
  children,
}: AuthGuardProps): React.JSX.Element {
  const router = useRouter();
  const pathname: string = usePathname();
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();

  const role: UserRole | null = session ? toRole(session.user.role) : null;
  const allowed: boolean = role !== null && allowedRoles.includes(role);

  useEffect(() => {
    if (isPending) {
      return;
    }
    if (!session) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (role !== null && !allowed) {
      router.replace(getDashboardPath(role));
    }
  }, [isPending, session, role, allowed, pathname, router]);

  if (isPending || !allowed) {
    return <PageLoader label={t("auth.checking")} />;
  }
  return <>{children}</>;
}
