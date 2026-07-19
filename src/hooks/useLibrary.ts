import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { libraryAPI, reviewsAPI, type ReviewItem, type WatchlistItem } from "@/services/api";

/**
 * Real user library backed by the API: favorites, watchlist and the user's own
 * rating. Replaces the old localStorage `useUser`. All writes require auth and
 * surface a sign-in prompt otherwise.
 */
export function useLibrary() {
  const { isAuthenticated } = useAuth();
  const qc = useQueryClient();

  const favoritesQ = useQuery({
    queryKey: ["favorites"],
    queryFn: libraryAPI.favorites,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 429) {
        return failureCount < 3;
      }
      return failureCount < 1;
    },
    retryDelay: (attemptIndex) => {
      return Math.min(1000 * Math.pow(2, attemptIndex), 30000);
    },
  });
  const watchlistQ = useQuery({
    queryKey: ["watchlist"],
    queryFn: libraryAPI.watchlist,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 429) {
        return failureCount < 3;
      }
      return failureCount < 1;
    },
    retryDelay: (attemptIndex) => {
      return Math.min(1000 * Math.pow(2, attemptIndex), 30000);
    },
  });

  const favoriteIds = new Set((favoritesQ.data ?? []).map((f) => f.movie));
  const watchlistByMovie = new Map<number, WatchlistItem>(
    (watchlistQ.data ?? []).map((w) => [w.movie, w]),
  );

  const requireAuth = (): boolean => {
    if (!isAuthenticated) {
      toast.error("Please sign in to save movies.");
      return false;
    }
    return true;
  };

  const toggleFavorite = useMutation({
    mutationFn: async (movieId: number) => {
      const currentFavorites = favoritesQ.data ?? await libraryAPI.favorites();
      const isSaved = currentFavorites.some((item) => item.movie === movieId);
      if (isSaved) {
        await libraryAPI.removeFavorite(movieId);
        return "removed" as const;
      }
      await libraryAPI.addFavorite(movieId);
      return "added" as const;
    },
    onSuccess: (result) => {
      qc.invalidateQueries({ queryKey: ["favorites"] });
      qc.invalidateQueries({ queryKey: ["recommendations"] });
      toast.success(result === "added" ? "Added to favorites" : "Removed from favorites");
    },
    onError: () => toast.error("Could not update favorites."),
  });

  const toggleWatchlist = useMutation({
    mutationFn: async (movieId: number) => {
      const currentWatchlist = watchlistQ.data ?? await libraryAPI.watchlist();
      const existing = currentWatchlist.find((item) => item.movie === movieId);
      if (existing) {
        await libraryAPI.removeWatchlist(existing.id);
        return "removed" as const;
      }
      await libraryAPI.addWatchlist({ movie: movieId, status: "TO_WATCH" });
      return "added" as const;
    },
    onSuccess: (result) => {
      qc.invalidateQueries({ queryKey: ["watchlist"] });
      qc.invalidateQueries({ queryKey: ["recommendations"] });
      toast.success(result === "added" ? "Added to watchlist" : "Removed from watchlist");
    },
    onError: () => toast.error("Could not update watchlist."),
  });

  return {
    isAuthenticated,
    favorites: favoritesQ.data ?? [],
    watchlist: watchlistQ.data ?? [],
    favoritesLoading: favoritesQ.isLoading,
    watchlistLoading: watchlistQ.isLoading,
    isFavorite: (movieId: number) => favoriteIds.has(movieId),
    isInWatchlist: (movieId: number) => watchlistByMovie.has(movieId),
    toggleFavorite: (movieId: number) => requireAuth() && toggleFavorite.mutate(movieId),
    toggleWatchlist: (movieId: number) => requireAuth() && toggleWatchlist.mutate(movieId),
    favoritePending: toggleFavorite.isPending,
    watchlistPending: toggleWatchlist.isPending,
  };
}

/**
 * All reviews for one movie, the signed-in user's own review (if any), and
 * mutations to rate quickly (stars only) or submit a full written review
 * (rating + title + comment).
 */
export function useMovieRating(movieId: number | undefined) {
  const { isAuthenticated, user } = useAuth();
  const qc = useQueryClient();

  const reviewsQ = useQuery({
    queryKey: ["movie-reviews", movieId],
    queryFn: () => reviewsAPI.forMovie(movieId!),
    enabled: Boolean(movieId),
    staleTime: 3 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 429) {
        return failureCount < 3;
      }
      return failureCount < 1;
    },
    retryDelay: (attemptIndex) => {
      return Math.min(1000 * Math.pow(2, attemptIndex), 30000);
    },
  });

  const reviews: ReviewItem[] = reviewsQ.data ?? [];
  const myReview = isAuthenticated ? reviews.find((r) => r.user === user?.id) : undefined;

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["movie-reviews", movieId] });
    qc.invalidateQueries({ queryKey: ["movie", String(movieId)] });
    // Rating a movie should influence your own "For You" feed, same as
    // favoriting/watchlisting already does.
    qc.invalidateQueries({ queryKey: ["recommendations"] });
  };

  const rate = useMutation({
    mutationFn: async (rating: number) => {
      if (!movieId) return;
      if (myReview) {
        await reviewsAPI.update(myReview.id, { rating, title: myReview.title ?? undefined, comment: myReview.comment ?? undefined });
      } else {
        await reviewsAPI.create({ movie: movieId, rating });
      }
    },
    onSuccess: () => {
      invalidate();
      toast.success("Rating saved");
    },
    onError: () => toast.error("Could not save rating. Please sign in."),
  });

  const submitReview = useMutation({
    mutationFn: async (payload: { rating: number; title?: string; comment?: string }) => {
      if (!movieId) return;
      if (myReview) {
        await reviewsAPI.update(myReview.id, payload);
      } else {
        await reviewsAPI.create({ movie: movieId, ...payload });
      }
    },
    onSuccess: () => {
      invalidate();
      toast.success(myReview ? "Review updated" : "Review submitted");
    },
    onError: () => toast.error("Could not save your review. Please try again."),
  });

  return {
    reviews,
    reviewsLoading: reviewsQ.isLoading,
    myReview,
    myRating: myReview?.rating ?? 0,
    rate: (rating: number) => {
      if (!isAuthenticated) {
        toast.error("Please sign in to rate movies.");
        return;
      }
      rate.mutate(rating);
    },
    submitReview: (payload: { rating: number; title?: string; comment?: string }) => {
      if (!isAuthenticated) {
        toast.error("Please sign in to review movies.");
        return;
      }
      submitReview.mutate(payload);
    },
    submitPending: submitReview.isPending,
  };
}
