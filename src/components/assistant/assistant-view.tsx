"use client";

import Link from "next/link";
import { Bot, LogIn, ShieldAlert } from "lucide-react";
import { ChatPanel } from "@/components/assistant/chat-panel";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/providers/language-provider";
import { useSession } from "@/lib/auth-client";
import { getDashboardPath, toRole } from "@/lib/roles";

export function AssistantView(): React.JSX.Element {
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();

  function renderBody(): React.JSX.Element {
    if (isPending) {
      return <Skeleton className="h-[36rem] w-full rounded-2xl" />;
    }

    // logged out: log in, then come straight back here
    if (!session) {
      return (
        <EmptyState
          icon={LogIn}
          title={t("assistant.loginTitle")}
          hint={t("assistant.loginText")}
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/login?redirect=%2Fai-assistant">
                {t("nav.login")}
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/register">{t("nav.register")}</Link>
            </Button>
          </div>
        </EmptyState>
      );
    }

    // the buyer features are for the "user" role only (the server checks it too)
    const role = toRole(session.user.role);
    if (role !== "user") {
      return (
        <EmptyState
          icon={ShieldAlert}
          title={t("assistant.onlyBuyers.title")}
          hint={t("assistant.onlyBuyers.text")}
        >
          <Button variant="outline" asChild>
            <Link href={getDashboardPath(role)}>{t("nav.dashboard")}</Link>
          </Button>
        </EmptyState>
      );
    }

    return <ChatPanel />;
  }

  return (
    <main>
      <section className="border-b bg-gradient-to-b from-secondary/70 to-background">
        <div className="mx-auto flex max-w-3xl items-start gap-4 px-4 py-10 sm:px-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Bot className="size-6" />
          </span>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t("assistant.title")}
            </h1>
            <p className="leading-relaxed text-muted-foreground">
              {t("assistant.subtitle")}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">{renderBody()}</div>
    </main>
  );
}
