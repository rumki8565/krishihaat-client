"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

interface ErrorStateProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export function ErrorState({
  error,
  reset,
}: ErrorStateProps): React.JSX.Element {
  const { t } = useLanguage();

  useEffect((): void => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl items-center px-4 py-12">
      <div className="w-full">
        <EmptyState
          icon={AlertTriangle}
          title={t("error.title")}
          hint={t("error.text")}
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={reset}>
              <RefreshCw className="size-4" />
              {t("dash.error.retry")}
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">
                <Home className="size-4" />
                {t("dash.backHome")}
              </Link>
            </Button>
          </div>
        </EmptyState>
      </div>
    </div>
  );
}
