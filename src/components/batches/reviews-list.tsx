"use client";

import { StarRating } from "@/components/shared/star-rating";
import { useLanguage } from "@/components/providers/language-provider";
import { formatDate, formatNumber } from "@/lib/format";
import type { FarmRating } from "@/types/batch";
import type { Review } from "@/types/review";

interface ReviewsListProps {
  reviews: Review[];
  rating: FarmRating;
}

export function ReviewsList({
  reviews,
  rating,
}: ReviewsListProps): React.JSX.Element {
  const { t, language } = useLanguage();

  return (
    <section aria-labelledby="reviews-heading" className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="reviews-heading" className="text-2xl font-bold tracking-tight">
          {t("details.reviews")}
        </h2>
        {rating.count > 0 ? (
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <StarRating rating={rating.average} />
            {formatNumber(rating.average, language)} (
            {formatNumber(rating.count, language)})
          </span>
        ) : null}
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-6 text-center">
          <p className="font-medium">{t("details.noReviews")}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("details.reviewsHint")}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {reviews.map((review: Review) => (
            <li key={review._id} className="rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{review.buyerName}</p>
                <StarRating rating={review.rating} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {review.comment}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {formatDate(review.createdAt, language)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
