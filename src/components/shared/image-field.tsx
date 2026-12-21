"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { SafeImage } from "@/components/shared/safe-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import {
  IMGBB_ENABLED,
  UploadError,
  uploadImage,
  type UploadErrorCode,
} from "@/lib/imgbb";
import { isHttpUrl } from "@/lib/validation";

interface ImageFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const UPLOAD_ERRORS: Record<UploadErrorCode, TranslationKey> = {
  notImage: "batchForm.upload.notImage",
  tooBig: "batchForm.upload.tooBig",
  failed: "batchForm.upload.failed",
};

export function ImageField({
  id,
  label,
  value,
  onChange,
  error,
}: ImageFieldProps): React.JSX.Element {
  const { t } = useLanguage();
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  const previewUrl: string = isHttpUrl(value.trim()) ? value.trim() : "";

  async function handleFile(
    event: ChangeEvent<HTMLInputElement>,
  ): Promise<void> {
    const file: File | undefined = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    setUploading(true);
    try {
      onChange(await uploadImage(file));
    } catch (uploadError) {
      const code: UploadErrorCode =
        uploadError instanceof UploadError ? uploadError.code : "failed";
      toast.error(t(UPLOAD_ERRORS[code]));
    } finally {
      setUploading(false);
    }
  }

  return (
    <FormField id={id} label={label} error={error}>
      <div className="flex gap-2">
        <Input
          id={id}
          type="url"
          inputMode="url"
          value={value}
          placeholder={t("batchForm.imagePlaceholder")}
          aria-invalid={Boolean(error)}
          onChange={(event): void => onChange(event.target.value)}
        />
        {IMGBB_ENABLED ? (
          <>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              tabIndex={-1}
              className="sr-only"
              onChange={(event): void => {
                void handleFile(event);
              }}
            />
            <Button
              type="button"
              variant="outline"
              disabled={uploading}
              onClick={(): void => fileInput.current?.click()}
            >
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ImagePlus className="size-4" />
              )}
              {uploading ? t("batchForm.uploading") : t("batchForm.upload")}
            </Button>
          </>
        ) : null}
      </div>

      {previewUrl ? (
        <div className="mt-2 aspect-[4/3] w-40 overflow-hidden rounded-lg border bg-muted">
          <SafeImage
            key={previewUrl}
            src={previewUrl}
            alt={t("batchForm.imagePreview")}
            className="size-full"
          />
        </div>
      ) : null}
    </FormField>
  );
}
