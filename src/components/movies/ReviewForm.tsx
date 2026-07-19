import { useEffect, useState } from "react";
import { Link } from "wouter";
import { RatingStars } from "@/components/movies/RatingStars";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import type { ReviewItem } from "@/services/api";

interface ReviewFormProps {
  myReview: ReviewItem | undefined;
  submitReview: (payload: { rating: number; title?: string; comment?: string }) => void;
  submitPending: boolean;
}

export function ReviewForm({ myReview, submitReview, submitPending }: ReviewFormProps) {
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(myReview?.rating ?? 0);
  const [title, setTitle] = useState(myReview?.title ?? "");
  const [comment, setComment] = useState(myReview?.comment ?? "");

  // Re-sync local draft when the user's own review loads/changes (e.g. after edit).
  useEffect(() => {
    setRating(myReview?.rating ?? 0);
    setTitle(myReview?.title ?? "");
    setComment(myReview?.comment ?? "");
  }, [myReview?.id, myReview?.rating, myReview?.title, myReview?.comment]);

  if (!isAuthenticated) {
    return (
      <div className="border-t pt-4">
        <p className="text-sm font-medium mb-2">Your Rating</p>
        <p className="text-sm text-muted-foreground">
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>{" "}
          to rate and review this movie.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1) return;
    submitReview({ rating, title: title.trim() || undefined, comment: comment.trim() || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="border-t pt-4 space-y-3">
      <p className="text-sm font-medium">{myReview ? "Your Review" : "Rate & Review"}</p>
      <RatingStars rating={rating} interactive onRate={setRating} />
      <Input
        placeholder="Title (optional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={200}
      />
      <Textarea
        placeholder="Share your thoughts about this movie (optional)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
      />
      <Button type="submit" size="sm" disabled={rating < 1 || submitPending}>
        {submitPending ? "Saving..." : myReview ? "Update Review" : "Submit Review"}
      </Button>
    </form>
  );
}
