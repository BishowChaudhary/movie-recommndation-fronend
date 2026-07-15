import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
  className?: string;
}

export function RatingStars({ rating, interactive = false, onRate, className }: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState(0);
  
  const displayRating = hoverRating > 0 ? hoverRating : rating;

  return (
    <div className={cn("flex items-center", className)} onMouseLeave={() => setHoverRating(0)}>
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = displayRating >= star;
        const halfFill = !fill && displayRating >= star - 0.5;

        return (
          <button
            key={star}
            className={cn(
              "relative text-yellow-500 transition-all",
              interactive ? "cursor-pointer hover:scale-110" : "cursor-default"
            )}
            onClick={() => interactive && onRate?.(star)}
            onMouseEnter={() => interactive && setHoverRating(star)}
            disabled={!interactive}
          >
            <Star className={cn("h-5 w-5", fill ? "fill-current" : "text-muted-foreground")} />
            {halfFill && (
              <div className="absolute inset-0 overflow-hidden w-1/2">
                <Star className="h-5 w-5 fill-current" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
