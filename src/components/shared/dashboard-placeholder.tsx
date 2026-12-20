"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { useLanguage } from "@/components/providers/language-provider";
import { useSession } from "@/lib/auth-client";
import { fillTemplate } from "@/lib/format";
import { toRole, type UserRole } from "@/lib/roles";

interface DashboardPlaceholderProps {
  title: string;
  role: UserRole;
}

export function DashboardPlaceholder({
  title,
  role,
}: DashboardPlaceholderProps): React.JSX.Element {
  const { t } = useLanguage();
  const { data: session } = useSession();

  return (
    <div>
      <PageHeader
        title={title}
        description={fillTemplate(t("dash.welcome"), {
          name: session?.user.name ?? "",
        })}
      />
      <div className="space-y-2 rounded-xl border bg-card p-6 text-sm shadow-sm">
        <p>Email: {session?.user.email}</p>
        <p>Role: {toRole(session?.user.role)}</p>
        {role === "operator" ? (
          <p>
            Verified:{" "}
            {session?.user.isVerified ? "yes" : "no (waiting for admin)"}
          </p>
        ) : null}
      </div>
    </div>
  );
}
