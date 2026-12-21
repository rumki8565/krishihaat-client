import type { UserRole } from "@/lib/roles";

export interface AppUser {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt: string;
}
