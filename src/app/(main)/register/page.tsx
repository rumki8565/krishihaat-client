import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage(): React.JSX.Element {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <RegisterForm />
    </main>
  );
}
