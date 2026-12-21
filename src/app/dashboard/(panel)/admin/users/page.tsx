import type { Metadata } from "next";
import { UsersView } from "@/components/admin/users-view";

export const metadata: Metadata = { title: "Manage Users" };

export default function AdminUsersPage(): React.JSX.Element {
  return <UsersView />;
}
