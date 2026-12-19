"use client";

import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import type { UserRole } from "@/lib/roles";

const ROLE_LABELS: Record<UserRole, TranslationKey> = {
  user: "role.user",
  operator: "role.operator",
  admin: "role.admin",
};

const ROLE_STYLES: Record<UserRole, string> = {
  user: "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200",
  operator:
    "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  admin:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
};

export function RoleBadge({ role }: { role: UserRole }): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <Badge variant="secondary" className={ROLE_STYLES[role]}>
      {t(ROLE_LABELS[role])}
    </Badge>
  );
}
