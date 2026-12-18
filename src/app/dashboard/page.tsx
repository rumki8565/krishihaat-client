"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageLoader } from "@/components/shared/page-loader";
import { useSession } from "@/lib/auth-client";
import { getDashboardPath, toRole } from "@/lib/roles";

export default function DashboardRedirectPage(): React.JSX.Element {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) {
      return;
    }
    if (!session) {
      router.replace("/login?redirect=/dashboard");
      return;
    }
    router.replace(getDashboardPath(toRole(session.user.role)));
  }, [isPending, session, router]);

  return <PageLoader />;
}
