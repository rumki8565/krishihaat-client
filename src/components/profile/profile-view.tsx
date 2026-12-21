"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { PageHeader } from "@/components/dashboard/page-header";
import { getInitials } from "@/components/layout/user-menu";
import { ImageField } from "@/components/shared/image-field";
import { RoleBadge } from "@/components/shared/role-badge";
import { VerifiedBadge } from "@/components/shared/status-badges";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import { authClient, useSession } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/districts";
import { fillTemplate, formatDate } from "@/lib/format";
import { toRole, type UserRole } from "@/lib/roles";
import { SELECT_CLASS } from "@/lib/styles";
import { isHttpUrl, isValidBdPhone, normalizePhone } from "@/lib/validation";

interface ProfileData {
  name: string;
  email: string;
  image: string;
  phone: string;
  district: string;
  address: string;
  farmName: string;
  isVerified: boolean;
  createdAt: string;
  role: UserRole;
}

interface ProfileValues {
  name: string;
  image: string;
  phone: string;
  district: string;
  address: string;
  farmName: string;
}

type ProfileErrors = Partial<Record<keyof ProfileValues, TranslationKey>>;

interface ProfileUpdate {
  name?: string;
  image?: string | null;
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
}

const ROLE_LABELS: Record<UserRole, TranslationKey> = {
  user: "role.user",
  operator: "role.operator",
  admin: "role.admin",
};

function validate(values: ProfileValues, role: UserRole): ProfileErrors {
  const errors: ProfileErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "auth.err.name";
  }
  if (values.image.trim() !== "" && !isHttpUrl(values.image.trim())) {
    errors.image = "batchForm.err.image";
  }
  if (values.phone.trim() !== "" && !isValidBdPhone(values.phone)) {
    errors.phone = "auth.err.phone";
  }
  if (values.address.trim() !== "" && values.address.trim().length < 5) {
    errors.address = "order.err.address";
  }
  if (role === "operator" && values.farmName.trim() === "") {
    errors.farmName = "auth.err.farmName";
  }
  return errors;
}

function ProfileForm({ profile }: { profile: ProfileData }): React.JSX.Element {
  const router = useRouter();
  const { t, language } = useLanguage();

  const [values, setValues] = useState<ProfileValues>({
    name: profile.name,
    image: profile.image,
    phone: profile.phone,
    district: profile.district,
    address: profile.address,
    farmName: profile.farmName,
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const isOperator: boolean = profile.role === "operator";
  const errors: ProfileErrors = validate(values, profile.role);

  function update(key: keyof ProfileValues, value: string): void {
    setValues(
      (current: ProfileValues): ProfileValues => ({ ...current, [key]: value }),
    );
  }

  function errorText(key: keyof ProfileValues): string | undefined {
    const error: TranslationKey | undefined = errors[key];
    return submitted && error ? t(error) : undefined;
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }

    // only the fields that changed are sent
    const body: ProfileUpdate = {};
    const name: string = values.name.trim();
    const image: string = values.image.trim();
    const phone: string =
      values.phone.trim() === "" ? "" : normalizePhone(values.phone);
    const address: string = values.address.trim();
    const farmName: string = values.farmName.trim();

    if (name !== profile.name) body.name = name;
    if (image !== profile.image) body.image = image === "" ? null : image;
    if (phone !== profile.phone) body.phone = phone;
    if (values.district !== profile.district) body.district = values.district;
    if (address !== profile.address) body.address = address;
    if (isOperator && farmName !== profile.farmName) body.farmName = farmName;

    if (Object.keys(body).length === 0) {
      toast.info(t("myBatches.noChanges"));
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await authClient.updateUser(body);
      if (error) {
        toast.error(error.message || t("profile.toast.failed"));
        return;
      }
      // the session refreshes by itself, so the navbar and the top bar show the new name and photo
      toast.success(t("profile.toast.saved"));
      router.refresh();
    } catch {
      toast.error(t("profile.toast.failed"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <aside className="h-fit space-y-4 rounded-xl border bg-card p-6 text-center shadow-sm">
        <Avatar className="mx-auto size-24 border">
          <AvatarImage src={profile.image || undefined} alt={profile.name} />
          <AvatarFallback className="bg-secondary text-2xl font-semibold text-secondary-foreground">
            {getInitials(profile.name)}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <p className="text-lg font-bold">{profile.name}</p>
          <p className="break-all text-sm text-muted-foreground">
            {profile.email}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <RoleBadge role={profile.role} />
          {isOperator ? <VerifiedBadge verified={profile.isVerified} /> : null}
        </div>
        {isOperator && profile.farmName ? (
          <p className="text-sm font-medium text-primary">{profile.farmName}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {fillTemplate(t("profile.joined"), {
            date: formatDate(profile.createdAt, language),
          })}
        </p>
      </aside>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-xl border bg-card p-4 shadow-sm sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="pf-email" label={t("profile.email")}>
            <Input
              id="pf-email"
              value={profile.email}
              readOnly
              className="bg-muted"
            />
          </FormField>
          <FormField id="pf-role" label={t("profile.role")}>
            <Input
              id="pf-role"
              value={t(ROLE_LABELS[profile.role])}
              readOnly
              className="bg-muted"
            />
          </FormField>
        </div>

        <FormField
          id="pf-name"
          label={t("auth.name")}
          error={errorText("name")}
        >
          <Input
            id="pf-name"
            autoComplete="name"
            value={values.name}
            aria-invalid={submitted && Boolean(errors.name)}
            onChange={(event): void => update("name", event.target.value)}
          />
        </FormField>

        <ImageField
          id="pf-image"
          label={t("profile.photo")}
          value={values.image}
          onChange={(value: string): void => update("image", value)}
          error={errorText("image")}
        />

        {isOperator ? (
          <FormField
            id="pf-farm"
            label={t("auth.farmName")}
            error={errorText("farmName")}
          >
            <Input
              id="pf-farm"
              value={values.farmName}
              aria-invalid={submitted && Boolean(errors.farmName)}
              onChange={(event): void => update("farmName", event.target.value)}
            />
          </FormField>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="pf-phone"
            label={t("auth.phone")}
            error={errorText("phone")}
          >
            <Input
              id="pf-phone"
              type="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              value={values.phone}
              aria-invalid={submitted && Boolean(errors.phone)}
              onChange={(event): void => update("phone", event.target.value)}
            />
          </FormField>

          <FormField id="pf-district" label={t("auth.district")}>
            <select
              id="pf-district"
              value={values.district}
              className={SELECT_CLASS}
              onChange={(event): void => update("district", event.target.value)}
            >
              <option value="">{t("auth.district.placeholder")}</option>
              {DISTRICTS.map((district: string) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField
          id="pf-address"
          label={
            isOperator
              ? t("profile.address.operator")
              : t("profile.address.user")
          }
          error={errorText("address")}
        >
          <Textarea
            id="pf-address"
            rows={3}
            autoComplete="street-address"
            value={values.address}
            aria-invalid={submitted && Boolean(errors.address)}
            onChange={(event): void => update("address", event.target.value)}
          />
        </FormField>

        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={submitting}
        >
          {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
          {t("profile.save")}
        </Button>
      </form>
    </div>
  );
}

export function ProfileView(): React.JSX.Element {
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();

  return (
    <div>
      <PageHeader
        title={t("profile.title")}
        description={t("profile.subtitle")}
      />

      {isPending || !session ? (
        <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-[34rem] rounded-xl" />
        </div>
      ) : (
        <ProfileForm
          key={session.user.id}
          profile={{
            name: session.user.name,
            email: session.user.email,
            image: session.user.image ?? "",
            phone: session.user.phone ?? "",
            district: session.user.district ?? "",
            address: session.user.address ?? "",
            farmName: session.user.farmName ?? "",
            isVerified: Boolean(session.user.isVerified),
            createdAt: new Date(session.user.createdAt).toISOString(),
            role: toRole(session.user.role),
          }}
        />
      )}
    </div>
  );
}
