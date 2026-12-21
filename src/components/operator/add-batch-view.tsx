"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { BatchForm } from "@/components/operator/batch-form";
import { VerificationBanner } from "@/components/operator/verification-banner";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { useAuthedData } from "@/hooks/use-authed-data";
import { ApiError } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import {
  emptyBatchValues,
  toCreateBody,
  type BatchFormValues,
} from "@/lib/batch-form";
import { apiFetchAuth } from "@/lib/token";
import type { Crop } from "@/types/crop";

interface CropsResponse {
  success: boolean;
  crops: Crop[];
}

export function AddBatchView(): React.JSX.Element {
  const router = useRouter();
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();
  const crops = useAuthedData<CropsResponse>("/api/crops?active=true");

  async function handleSubmit(values: BatchFormValues): Promise<void> {
    try {
      await apiFetchAuth<unknown>("/api/batches", {
        method: "POST",
        body: toCreateBody(values),
      });
      toast.success(t("addBatch.toast.created"));
      router.push("/dashboard/operator/my-batches");
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("addBatch.toast.failed"),
      );
    }
  }

  function renderBody(): React.JSX.Element {
    if (isPending || !session) {
      return <TableSkeleton rows={4} />;
    }

    // the page is blocked until the admin verifies the operator
    if (!session.user.isVerified) {
      return (
        <div className="space-y-4">
          <VerificationBanner />
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
              <Lock className="size-7" />
            </span>
            <h2 className="text-lg font-semibold">
              {t("addBatch.blocked.title")}
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              {t("op.verify.banner")}
            </p>
            <Button variant="outline" asChild>
              <Link href="/dashboard/operator">{t("dash.nav.overview")}</Link>
            </Button>
          </div>
        </div>
      );
    }

    if (crops.state.status === "loading") {
      return <TableSkeleton rows={4} />;
    }
    if (crops.state.status === "error") {
      return <DataError onRetry={crops.reload} />;
    }

    return (
      <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-6">
        <BatchForm
          mode="create"
          initial={emptyBatchValues()}
          crops={crops.state.data.crops}
          operator={{
            name: session.user.name,
            email: session.user.email,
            farmName: session.user.farmName ?? "",
          }}
          submitLabel={t("addBatch.submit")}
          onSubmit={handleSubmit}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title={t("addBatch.title")}
        description={t("addBatch.subtitle")}
      />
      {renderBody()}
    </div>
  );
}
