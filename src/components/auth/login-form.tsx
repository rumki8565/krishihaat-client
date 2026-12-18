"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/auth/form-field";
import { GoogleIcon } from "@/components/auth/google-icon";
import { PasswordInput } from "@/components/auth/password-input";
import { useLanguage } from "@/components/providers/language-provider";
import { signIn, useSession } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/token";
import { safeRedirectPath } from "@/lib/roles";
import { isValidEmail } from "@/lib/validation";
import type { TranslationKey } from "@/i18n/dictionaries";

interface LoginErrors {
  email?: TranslationKey;
  password?: TranslationKey;
}

export function LoginForm(): React.JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();

  // "/dashboard" sends the user to the dashboard of their own role
  const redirectTo: string =
    safeRedirectPath(searchParams.get("redirect")) ?? "/dashboard";

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [googleLoading, setGoogleLoading] = useState<boolean>(false);

  // a logged-in user does not need the login page
  useEffect(() => {
    if (!isPending && session) {
      router.replace(redirectTo);
    }
  }, [isPending, session, redirectTo, router]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const nextErrors: LoginErrors = {};
    if (!isValidEmail(email)) nextErrors.email = "auth.err.email";
    if (password.length === 0)
      nextErrors.password = "auth.err.passwordRequired";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const { error } = await signIn.email({ email: email.trim(), password });
    setSubmitting(false);

    if (error) {
      toast.error(t("auth.toast.loginFailed"));
      return;
    }
    clearCachedToken();
    toast.success(t("auth.toast.loggedIn"));
    router.push(redirectTo);
    router.refresh();
  }

  async function handleGoogle(): Promise<void> {
    setGoogleLoading(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: redirectTo,
    });
    if (error) {
      toast.error(t("auth.toast.googleFailed"));
      setGoogleLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">
          {t("auth.login.title")}
        </CardTitle>
        <CardDescription>{t("auth.login.subtitle")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormField
            id="email"
            label={t("auth.email")}
            error={errors.email ? t(errors.email) : undefined}
          >
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              aria-invalid={Boolean(errors.email)}
              onChange={(event): void => setEmail(event.target.value)}
            />
          </FormField>

          <FormField
            id="password"
            label={t("auth.password")}
            error={errors.password ? t(errors.password) : undefined}
          >
            <PasswordInput
              id="password"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              invalid={Boolean(errors.password)}
            />
          </FormField>

          <Button
            type="submit"
            className="w-full"
            disabled={submitting || googleLoading}
          >
            {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
            {t("auth.login.submit")}
          </Button>
        </form>

        <div className="flex items-center gap-3 text-xs uppercase text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          {t("auth.or")}
          <span className="h-px flex-1 bg-border" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={submitting || googleLoading}
          onClick={handleGoogle}
        >
          {googleLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <GoogleIcon />
          )}
          {t("auth.google")}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          {t("auth.noAccount")}{" "}
          <Link
            href="/register"
            className="font-semibold text-primary hover:underline"
          >
            {t("nav.register")}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
