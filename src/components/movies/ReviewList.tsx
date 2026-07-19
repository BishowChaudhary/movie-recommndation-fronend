import { MessageSquare } from "lucide-react";
import { RatingStars } from "@/components/movies/RatingStars";
import type { ReviewItem } from "@/services/api";

interface ReviewListProps {
  reviews: ReviewItem[];
  loading?: boolean;
}

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 30) return `${diffDays} days ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths} month${diffMonths > 1 ? "s" : ""} ago`;
  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears} year${diffYears > 1 ? "s" : ""} ago`;
}

export function ReviewList({ reviews, loading }: ReviewListProps) {
  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading reviews...</p>;
  }

  const written = reviews.filter((r) => (r.comment && r.comment.trim()) || (r.title && r.title.trim()));

  if (written.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-8 text-center text-muted-foreground">
        <MessageSquare className="h-6 w-6" />
        <p className="text-sm">No written reviews yet — be the first to share your thoughts.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {written.map((review) => (
        <div key={review.id} className="rounded-lg border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-medium">{review.user_name || "Anonymous"}</span>
              <RatingStars rating={review.rating} className="scale-90" />
            </div>
            <span className="text-xs text-muted-foreground">{timeAgo(review.created_at)}</span>
          </div>
          {review.title && <p className="mt-2 font-semibold">{review.title}</p>}
          {review.comment && <p className="mt-1 text-sm text-muted-foreground">{review.comment}</p>}
        </div>
      ))}
    </div>
  );
}
