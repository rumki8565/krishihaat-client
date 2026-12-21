"use client";

import { useState } from "react";
import { Loader2, ShieldCheck, ShieldOff, Users } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { getInitials } from "@/components/layout/user-menu";
import { EmptyState } from "@/components/shared/empty-state";
import { RoleBadge } from "@/components/shared/role-badge";
import { VerifiedBadge } from "@/components/shared/status-badges";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/components/providers/language-provider";
import { useAuthedData } from "@/hooks/use-authed-data";
import { ApiError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { UserRole } from "@/lib/roles";
import { apiFetchAuth } from "@/lib/token";
import type { AppUser } from "@/types/user";

type RoleFilter = "all" | UserRole;

interface UsersResponse {
  success: boolean;
  users: AppUser[];
}

interface UserAvatarProps {
  user: AppUser;
}

function UserAvatar({ user }: UserAvatarProps): React.JSX.Element {
  return (
    <Avatar className="size-10 border">
      <AvatarImage src={user.image ?? undefined} alt={user.name} />
      <AvatarFallback className="bg-secondary text-sm font-semibold text-secondary-foreground">
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  );
}

interface VerifyButtonProps {
  user: AppUser;
  busy: boolean;
  onToggle: (user: AppUser) => void;
}

function VerifyButton({
  user,
  busy,
  onToggle,
}: VerifyButtonProps): React.JSX.Element {
  const { t } = useLanguage();

  if (user.role !== "operator") {
    return <span className="text-muted-foreground">—</span>;
  }

  const verified: boolean = Boolean(user.isVerified);
  return (
    <Button
      size="sm"
      variant={verified ? "outline" : "default"}
      disabled={busy}
      onClick={(): void => onToggle(user)}
    >
      {busy ? (
        <Loader2 className="size-4 animate-spin" />
      ) : verified ? (
        <ShieldOff className="size-4" />
      ) : (
        <ShieldCheck className="size-4" />
      )}
      {verified ? t("users.unverify") : t("users.verify")}
    </Button>
  );
}

export function UsersView(): React.JSX.Element {
  const { t, language } = useLanguage();
  const [role, setRole] = useState<RoleFilter>("all");
  const users = useAuthedData<UsersResponse>(
    role === "all" ? "/api/admin/users" : `/api/admin/users?role=${role}`,
  );
  const [busyId, setBusyId] = useState<string | null>(null);

  async function toggleVerification(user: AppUser): Promise<void> {
    const next: boolean = !user.isVerified;
    setBusyId(user._id);
    try {
      await apiFetchAuth<unknown>(`/api/admin/users/${user._id}/verify`, {
        method: "PATCH",
        body: { isVerified: next },
      });
      toast.success(
        next ? t("users.toast.verified") : t("users.toast.unverified"),
      );
      users.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("users.toast.failed"),
      );
    } finally {
      setBusyId(null);
    }
  }

  const options: { value: RoleFilter; label: string }[] = [
    { value: "all", label: t("user.orders.filter.all") },
    { value: "user", label: t("role.user") },
    { value: "operator", label: t("role.operator") },
    { value: "admin", label: t("role.admin") },
  ];

  function renderBody(): React.JSX.Element {
    if (users.state.status === "loading") {
      return <TableSkeleton />;
    }
    if (users.state.status === "error") {
      return <DataError onRetry={users.reload} />;
    }

    const list: AppUser[] = users.state.data.users;
    if (list.length === 0) {
      return (
        <EmptyState
          icon={Users}
          title={t("users.empty")}
          hint={t("users.emptyHint")}
        />
      );
    }

    return (
      <>
        <div className="hidden rounded-xl border bg-card lg:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("table.user")}</TableHead>
                <TableHead>{t("table.email")}</TableHead>
                <TableHead>{t("table.role")}</TableHead>
                <TableHead>{t("table.district")}</TableHead>
                <TableHead>{t("table.joined")}</TableHead>
                <TableHead>{t("table.verification")}</TableHead>
                <TableHead>{t("table.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((user: AppUser) => (
                <TableRow key={user._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <UserAvatar user={user} />
                      <div className="min-w-0">
                        <p className="font-medium">{user.name}</p>
                        {user.farmName ? (
                          <p className="text-xs text-muted-foreground">
                            {user.farmName}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <RoleBadge role={user.role} />
                  </TableCell>
                  <TableCell>{user.district ?? "—"}</TableCell>
                  <TableCell>{formatDate(user.createdAt, language)}</TableCell>
                  <TableCell>
                    {user.role === "operator" ? (
                      <VerifiedBadge verified={Boolean(user.isVerified)} />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <VerifyButton
                      user={user}
                      busy={busyId === user._id}
                      onToggle={(target: AppUser): void => {
                        void toggleVerification(target);
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-4 lg:hidden">
          {list.map((user: AppUser) => (
            <article
              key={user._id}
              className="space-y-3 rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <UserAvatar user={user} />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                  {user.farmName ? (
                    <p className="text-xs text-muted-foreground">
                      {user.farmName}
                    </p>
                  ) : null}
                </div>
                <RoleBadge role={user.role} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-muted-foreground">
                  {user.district ?? "—"} ·{" "}
                  {formatDate(user.createdAt, language)}
                </span>
                {user.role === "operator" ? (
                  <VerifiedBadge verified={Boolean(user.isVerified)} />
                ) : null}
              </div>
              <VerifyButton
                user={user}
                busy={busyId === user._id}
                onToggle={(target: AppUser): void => {
                  void toggleVerification(target);
                }}
              />
            </article>
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <PageHeader title={t("users.title")} description={t("users.subtitle")} />
      <FilterTabs
        options={options}
        value={role}
        onChange={setRole}
        label={t("table.role")}
      />
      {renderBody()}
    </div>
  );
}
