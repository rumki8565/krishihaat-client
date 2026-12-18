"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { PasswordInput } from "@/components/auth/password-input";
import { useLanguage } from "@/components/providers/language-provider";
import { signUp, useSession } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/token";
import { DISTRICTS } from "@/lib/districts";
import { getDashboardPath, toRole } from "@/lib/roles";
import {
  isValidBdPhone,
  isValidEmail,
  normalizePhone,
  passwordRuleError,
} from "@/lib/validation";
import type { TranslationKey } from "@/i18n/dictionaries";

type AccountType = "user" | "operator";

interface RegisterErrors {
  name?: TranslationKey;
  email?: TranslationKey;
  password?: TranslationKey;
  phone?: TranslationKey;
  district?: TranslationKey;
  farmName?: TranslationKey;
}

const SELECT_CLASS =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive";

export function RegisterForm(): React.JSX.Element {
  const router = useRouter();
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [district, setDistrict] = useState<string>("");
  const [accountType, setAccountType] = useState<AccountType>("user");
  const [farmName, setFarmName] = useState<string>("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!isPending && session) {
      router.replace(getDashboardPath(toRole(session.user.role)));
    }
  }, [isPending, session, router]);

  function validate(): RegisterErrors {
    const next: RegisterErrors = {};
    if (name.trim().length < 2) next.name = "auth.err.name";
    if (!isValidEmail(email)) next.email = "auth.err.email";
    const passwordProblem: TranslationKey | null = passwordRuleError(password);
    if (passwordProblem) next.password = passwordProblem;
    if (!isValidBdPhone(phone)) next.phone = "auth.err.phone";
    if (district.length === 0) next.district = "auth.err.district";
    if (accountType === "operator" && farmName.trim().length === 0) {
      next.farmName = "auth.err.farmName";
    }
    return next;
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const nextErrors: RegisterErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const { error } = await signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      role: accountType, // the server accepts only "user" or "operator" and saves "user" otherwise
      phone: normalizePhone(phone),
      district,
      ...(accountType === "operator" ? { farmName: farmName.trim() } : {}),
    });
    setSubmitting(false);

    if (error) {
      toast.error(error.message || t("auth.toast.registerFailed"));
      return;
    }
    clearCachedToken();
    toast.success(t("auth.toast.registered"));
    router.push(getDashboardPath(accountType));
    router.refresh();
  }

  const typeOptions: {
    value: AccountType;
    title: TranslationKey;
    hint: TranslationKey;
  }[] = [
    { value: "user", title: "auth.type.user", hint: "auth.type.userHint" },
    {
      value: "operator",
      title: "auth.type.operator",
      hint: "auth.type.operatorHint",
    },
  ];

  return (
    <Card className="w-full max-w-lg shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">
          {t("auth.register.title")}
        </CardTitle>
        <CardDescription>{t("auth.register.subtitle")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">
              {t("auth.accountType")}
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {typeOptions.map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-lg border p-3 transition-colors ${
                    accountType === option.value
                      ? "border-primary bg-secondary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="accountType"
                    value={option.value}
                    checked={accountType === option.value}
                    onChange={(): void => setAccountType(option.value)}
                    className="sr-only"
                  />
                  <span className="block text-sm font-semibold">
                    {t(option.title)}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {t(option.hint)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <FormField
            id="name"
            label={t("auth.name")}
            error={errors.name ? t(errors.name) : undefined}
          >
            <Input
              id="name"
              autoComplete="name"
              value={name}
              aria-invalid={Boolean(errors.name)}
              onChange={(event): void => setName(event.target.value)}
            />
          </FormField>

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
              autoComplete="new-password"
              invalid={Boolean(errors.password)}
            />
          </FormField>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="phone"
              label={t("auth.phone")}
              error={errors.phone ? t(errors.phone) : undefined}
            >
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                onChange={(event): void => setPhone(event.target.value)}
              />
            </FormField>

            <FormField
              id="district"
              label={t("auth.district")}
              error={errors.district ? t(errors.district) : undefined}
            >
              <select
                id="district"
                value={district}
                aria-invalid={Boolean(errors.district)}
                className={SELECT_CLASS}
                onChange={(event): void => setDistrict(event.target.value)}
              >
                <option value="">{t("auth.district.placeholder")}</option>
                {DISTRICTS.map((item: string) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          {accountType === "operator" ? (
            <FormField
              id="farmName"
              label={t("auth.farmName")}
              error={errors.farmName ? t(errors.farmName) : undefined}
            >
              <Input
                id="farmName"
                value={farmName}
                aria-invalid={Boolean(errors.farmName)}
                onChange={(event): void => setFarmName(event.target.value)}
              />
            </FormField>
          ) : null}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
            {t("auth.register.submit")}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          {t("auth.haveAccount")}{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            {t("nav.login")}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
