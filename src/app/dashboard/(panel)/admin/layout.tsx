import { AuthGuard } from "@/components/shared/auth-guard";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return <AuthGuard allowedRoles={["admin"]}>{children}</AuthGuard>;
}
