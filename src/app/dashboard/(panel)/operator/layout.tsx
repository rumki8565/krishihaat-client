import { AuthGuard } from "@/components/shared/auth-guard";

export default function OperatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return <AuthGuard allowedRoles={["operator"]}>{children}</AuthGuard>;
}
