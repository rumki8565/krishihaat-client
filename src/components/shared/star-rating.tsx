import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
}

export function StarRating({
  rating,
  className,
}: StarRatingProps): React.JSX.Element {
  const filled: number = Math.round(rating);

  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${rating} / 5`}
    >
      {[1, 2, 3, 4, 5].map((position: number) => (
        <Star
          key={position}
          className={cn(
            "size-4",
            position <= filled
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/40",
          )}
        />
      ))}
    </span>
  );
}
