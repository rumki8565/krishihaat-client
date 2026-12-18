"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthGuard } from "@/components/shared/auth-guard";
import { signOut, useSession } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/token";
import { toRole, type UserRole } from "@/lib/roles";

interface DashboardPlaceholderProps {
  title: string;
  role: UserRole;
}

export function DashboardPlaceholder({
  title,
  role,
}: DashboardPlaceholderProps): React.JSX.Element {
  const router = useRouter();
  const { data: session } = useSession();

  async function handleLogout(): Promise<void> {
    await signOut();
    clearCachedToken();
    toast.success("Logged out");
    router.push("/login");
    router.refresh();
  }

  return (
    <AuthGuard allowedRoles={[role]}>
      <main className="mx-auto max-w-xl space-y-4 p-8">
        <h1 className="text-3xl font-bold text-primary">{title}</h1>
        <p>
          Logged in as <strong>{session?.user.name}</strong> (
          {session?.user.email})
        </p>
        <p>Role: {toRole(session?.user.role)}</p>
        {role === "operator" ? (
          <p>
            Verified:{" "}
            {session?.user.isVerified ? "yes" : "no (waiting for admin)"}
          </p>
        ) : null}
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </main>
    </AuthGuard>
  );
}
