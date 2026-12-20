"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Loader2, Star } from "lucide-react";
import { toast } from "sonner";
import { StarInput } from "@/components/user/star-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/providers/language-provider";
import { ApiError } from "@/lib/api";
import { apiFetchAuth } from "@/lib/token";
import type { Order } from "@/types/order";

interface ReviewDialogProps {
  order: Order;
  onSaved: () => void;
}

export function ReviewDialog({
  order,
  onSaved,
}: ReviewDialogProps): React.JSX.Element {
  const { t } = useLanguage();
  const [open, setOpen] = useState<boolean>(false);
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const trimmed: string = comment.trim();
  const ratingError: string | undefined =
    rating < 1 ? t("review.err.rating") : undefined;
  const commentError: string | undefined =
    trimmed.length < 3 || trimmed.length > 300
      ? t("review.err.comment")
      : undefined;

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setSubmitted(true);
    if (ratingError || commentError) {
      return;
    }

    setSubmitting(true);
    try {
      await apiFetchAuth<unknown>("/api/reviews", {
        method: "POST",
        body: { orderId: order._id, rating, comment: trimmed },
      });
      toast.success(t("review.toast.thanks"));
      setOpen(false);
      onSaved();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("review.toast.failed"),
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Star className="size-4" />
          {t("orders.review")}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("review.title")}</DialogTitle>
          <DialogDescription>{order.batchTitle}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t("review.subtitle")}
          </p>

          <div className="space-y-2">
            <p className="text-sm font-medium">{t("review.rating")}</p>
            <StarInput
              value={rating}
              onChange={setRating}
              label={t("review.rating")}
            />
            {submitted && ratingError ? (
              <p role="alert" className="text-sm text-destructive">
                {ratingError}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`review-${order._id}`}>{t("review.comment")}</Label>
            <Textarea
              id={`review-${order._id}`}
              rows={4}
              maxLength={300}
              value={comment}
              placeholder={t("review.comment.placeholder")}
              aria-invalid={submitted && Boolean(commentError)}
              onChange={(event): void => setComment(event.target.value)}
            />
            <div className="flex items-start justify-between gap-3">
              {submitted && commentError ? (
                <p role="alert" className="text-sm text-destructive">
                  {commentError}
                </p>
              ) : (
                <span />
              )}
              <span className="text-xs text-muted-foreground">
                {trimmed.length}/300
              </span>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
            {t("review.submit")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
