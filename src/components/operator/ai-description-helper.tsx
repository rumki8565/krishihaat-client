"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/components/providers/language-provider";
import { ApiError } from "@/lib/api";
import { apiFetchAuth } from "@/lib/token";

interface AiDescriptionHelperProps {
  cropName: string;
  district: string;
  onGenerated: (description: string) => void;
}

export function AiDescriptionHelper({
  cropName,
  district,
  onGenerated,
}: AiDescriptionHelperProps): React.JSX.Element {
  const { t, language } = useLanguage();
  const [keywords, setKeywords] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleGenerate(): Promise<void> {
    if (cropName === "") {
      toast.error(t("ai.needCrop"));
      return;
    }
    if (keywords.trim() === "") {
      toast.error(t("ai.needKeywords"));
      return;
    }

    setLoading(true);
    try {
      const data = await apiFetchAuth<{
        success: boolean;
        description: string;
      }>("/api/ai/batch-description", {
        method: "POST",
        body: {
          cropName,
          district: district || undefined,
          keywords: keywords.trim(),
          language,
        },
      });
      onGenerated(data.description);
      toast.success(t("ai.toast.done"));
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("ai.toast.failed"),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3 rounded-lg border border-dashed border-primary/40 bg-secondary/40 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Sparkles className="size-4" />
        {t("ai.title")}
      </p>
      <div className="space-y-2">
        <Label htmlFor="ai-keywords">{t("ai.keywords")}</Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="ai-keywords"
            value={keywords}
            maxLength={300}
            placeholder={t("ai.keywords.placeholder")}
            onChange={(event): void => setKeywords(event.target.value)}
            onKeyDown={(event): void => {
              if (event.key === "Enter") {
                event.preventDefault();
                void handleGenerate();
              }
            }}
          />
          <Button
            type="button"
            variant="secondary"
            disabled={loading || cropName === ""}
            onClick={(): void => {
              void handleGenerate();
            }}
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            {loading ? t("ai.generating") : t("ai.generate")}
          </Button>
        </div>
        {cropName === "" ? (
          <p className="text-xs text-muted-foreground">{t("ai.needCrop")}</p>
        ) : null}
      </div>
    </div>
  );
}
