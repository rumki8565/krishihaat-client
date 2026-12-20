import { AuthGuard } from "@/components/shared/auth-guard";

export default function UserLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return <AuthGuard allowedRoles={["user"]}>{children}</AuthGuard>;
}
