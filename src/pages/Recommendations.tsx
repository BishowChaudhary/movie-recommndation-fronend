import { useEffect } from "react";
import { Link } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AlertCircle, Brain, Heart, Loader2, Plus, RefreshCw, Star } from "lucide-react";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLibrary } from "@/hooks/useLibrary";
import { ApiMovie, catalogAPI, mediaUrl, RecommendationItem, recommendationsAPI } from "@/services/api";

const normalizeRecommendations = (results: RecommendationItem[] | ApiMovie[] | undefined, message?: string): RecommendationItem[] => {
  if (!results) return [];
  return results.map((item) => {
    if ("movie" in item) return item;
    return {
      movie: item,
      score: Math.round(item.popularity_score || 0),
      reason: message || "Popular with MuvMandu viewers.",
    };
  });
};

const componentLabel = (key: string) => {
  const labels: Record<string, string> = {
    profile: "Profile",
    genre: "Genre",
    mood: "Mood",
    similar_viewers: "Similar viewers",
    collaborative: "Similar viewers",
    content: "Profile",
    rating: "Community rating",
    search: "Your searches",
    click: "Your clicks",
    location: "Nearby halls",
    recency: "New release",
    watchlist: "Your saved list",
    popularity: "Trending",
  };
  return labels[key] || key.replace(/_/g, " ");
};

// These signals are the ones most likely to have no underlying data yet
// (few users, no reviews/searches/clicks/location saved) — a 0% reading for
// them means "nothing to go on", not "confirmed no match", so they get an
// honest "not enough data" state instead of a bare percentage.
const SPARSE_PRONE_COMPONENTS = new Set(["similar_viewers", "collaborative", "search", "click", "location", "rating"]);

export default function Recommendations() {
  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["recommendations", "home"],
    // No forced refresh here — the backend already recomputes on every
    // write that matters (favorite, watchlist, rating, onboarding) and only
    // recomputes inline if nothing is cached yet, so a plain read is fast
    // (~10x quicker than forcing a full recompute on every page visit).
    queryFn: () => recommendationsAPI.home(),
    staleTime: 2 * 60_000,
    retry: false,
  });

  // A real, user-requested recompute (not just a re-read) — used by the
  // "Refresh" button so recompute cost is paid only when explicitly asked
  // for, not on every normal visit.
  const refreshMutation = useMutation({
    mutationFn: recommendationsAPI.recalculate,
    onSuccess: () => refetch(),
  });
  const refreshing = refreshMutation.isPending || isFetching;

  useEffect(() => {
    document.title = "For You - MuvMandu";
  }, []);

  const items = normalizeRecommendations(data?.results, data?.message);

  return (
    <Layout>
      <div className="container px-4 py-8 md:px-8">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" />
              Personal picks from your taste profile
            </div>
            <h1 className="font-serif text-3xl font-bold md:text-4xl">For You</h1>
            <p className="mt-2 text-muted-foreground">Personalized Nepali movie recommendations from your persona and activity.</p>
          </div>
          <Button variant="outline" onClick={() => refreshMutation.mutate()} disabled={refreshing}>
            {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
            Refresh
          </Button>
        </header>

        <div className="mb-4">
          <ApiErrorLogPanel />
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <RecommendationCardSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-6">
            <div className="mb-4 flex items-center gap-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <h2 className="font-serif text-xl font-bold">Recommendations unavailable</h2>
            </div>
            <p className="mb-5 text-sm text-muted-foreground">
              Complete your persona setup or check the API diagnostic details above.
            </p>
            <Button asChild>
              <Link href="/onboarding">Open persona setup</Link>
            </Button>
          </div>
        ) : items.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <RecommendationCard key={item.movie.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed bg-muted/20 p-10 text-center">
            <h2 className="mb-2 font-serif text-2xl font-bold">No matches yet</h2>
            <p className="mb-6 text-muted-foreground">Update your persona and try another recommendation pass.</p>
            <Button asChild>
              <Link href="/onboarding">Update persona</Link>
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}

function RecommendationCard({ item }: { item: RecommendationItem }) {
  const {
    isFavorite,
    isInWatchlist,
    toggleFavorite,
    toggleWatchlist,
    favoritePending,
    watchlistPending,
  } = useLibrary();
  const movie = item.movie;
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "";
  const rating = Number.parseFloat(movie.average_rating || "0");
  const favorited = isFavorite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <article className="overflow-hidden rounded-lg border bg-card">
      <Link
        href={`/movie/${movie.id}`}
        className="block"
        onClick={() => catalogAPI.recordMovieClick(movie.id, "recommendation")}
      >
        <div className="aspect-[2/3] bg-muted">
          {movie.poster ? (
            <img src={mediaUrl(movie.poster)} alt={movie.name} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-5 text-center">
              <h3 className="font-serif text-2xl font-bold">{movie.name}</h3>
            </div>
          )}
        </div>
      </Link>
      <div className="space-y-3 p-4">
        <div>
          <div className="mb-1 flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 font-serif text-lg font-bold">{movie.name}</h3>
            <Badge variant="secondary">{Math.round(item.score)}%</Badge>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{year}</span>
            <span>{movie.language}</span>
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-current text-yellow-500" />
              {rating.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {movie.genres.slice(0, 3).map((genre) => (
            <Badge key={genre.id} variant="outline">{genre.name}</Badge>
          ))}
        </div>

        <p className="line-clamp-3 text-sm text-muted-foreground">{item.reason}</p>

        {item.components && (
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-3">
            {Object.entries(item.components).map(([key, value]) => {
              const noData = value === 0 && SPARSE_PRONE_COMPONENTS.has(key);
              return (
                <div
                  key={key}
                  className={`rounded-md px-2 py-1 ${noData ? "bg-muted/40 italic text-muted-foreground/70" : "bg-muted"}`}
                  title={noData ? "Not enough data yet — rate, favorite, or click more movies to unlock this signal." : undefined}
                >
                  {componentLabel(key)}: {noData ? "not enough data yet" : `${Math.round(value)}%`}
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <Button variant={inWatchlist ? "default" : "outline"} size="sm" onClick={() => toggleWatchlist(movie.id)} disabled={watchlistPending}>
            {watchlistPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
            {inWatchlist ? "Saved" : "Playlist"}
          </Button>
          <Button variant={favorited ? "default" : "outline"} size="sm" onClick={() => toggleFavorite(movie.id)} disabled={favoritePending}>
            {favoritePending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Heart className={`mr-2 h-4 w-4 ${favorited ? "fill-current" : ""}`} />}
            {favorited ? "Favorited" : "Favorite"}
          </Button>
        </div>
      </div>
    </article>
  );
}

// Mirrors RecommendationCard's exact shape so the page doesn't jump/reflow
// once real data arrives — this is what makes the first load feel fast even
// though the network request is still in flight.
function RecommendationCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Skeleton className="aspect-[2/3] w-full rounded-none" />
      <div className="space-y-3 p-4">
        <div>
          <div className="mb-1 flex items-start justify-between gap-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-5 w-10 shrink-0 rounded-full" />
          </div>
          <Skeleton className="h-3 w-1/2" />
        </div>
        <div className="flex gap-1">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <div className="grid grid-cols-2 gap-2">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>
      </div>
    </div>
  );
}
