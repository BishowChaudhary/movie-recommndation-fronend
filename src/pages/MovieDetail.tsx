import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Layout } from "@/components/layout/Layout";
import { useMovie } from "@/hooks/useMovies";
import { RatingStars } from "@/components/movies/RatingStars";
import { ReviewForm } from "@/components/movies/ReviewForm";
import { ReviewList } from "@/components/movies/ReviewList";
import { useLibrary, useMovieRating } from "@/hooks/useLibrary";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Play, Plus, Check, Film, MapPin, CalendarClock, Heart, Loader2, Navigation } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useParams } from "wouter";
import { catalogAPI, hallsAPI, type Hall, type Showtime } from "@/services/api";
import { Seo } from "@/components/Seo";
import { roundCoordinate } from "@/lib/utils";

const STATUS_LABEL: Record<string, string> = {
  NOW_SHOWING: "Now Showing",
  UPCOMING: "Upcoming",
  RELEASED: "Released",
  ARCHIVED: "Archived",
  DRAFT: "Draft",
};

export default function MovieDetail() {
  const { id } = useParams();
  const { data: movie, isLoading } = useMovie(id || "");
  const { isInWatchlist, isFavorite, toggleWatchlist, toggleFavorite } = useLibrary();
  const { reviews, reviewsLoading, myReview, submitReview, submitPending } = useMovieRating(movie?.numericId);
  const [trailerOpen, setTrailerOpen] = useState(false);

  // Showtimes for this movie (which halls are screening it).
  const { data: showtimes = [] } = useQuery({
    queryKey: ["movie-showtimes", movie?.numericId],
    queryFn: () => catalogAPI.movieShowtimes(movie!.numericId),
    enabled: Boolean(movie?.numericId),
  });

  // Nearby-halls: use the user's already-saved profile location first (no
  // prompt); otherwise offer a button to detect it, matching the same
  // geolocation pattern already used on the public Halls page.
  const { user } = useAuth();
  const [manualLoc, setManualLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const profileLat = user?.profile?.latitude ? Number(user.profile.latitude) : null;
  const profileLng = user?.profile?.longitude ? Number(user.profile.longitude) : null;
  const userLoc = manualLoc || (profileLat && profileLng ? { lat: profileLat, lng: profileLng } : null);

  const findNearestHalls = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setManualLoc({ lat: roundCoordinate(pos.coords.latitude), lng: roundCoordinate(pos.coords.longitude) });
        setLocating(false);
      },
      () => {
        toast.error("Allow location permission to find the nearest halls.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  // Halls (with distance_km once a location is known) — joined client-side
  // with showtimes by hall id so each hall's card shows its own address and
  // its own list of shows for this movie.
  const { data: allHalls = [] } = useQuery({
    queryKey: ["movie-detail-halls", userLoc],
    queryFn: () => hallsAPI.list(userLoc ? { lat: String(userLoc.lat), lng: String(userLoc.lng) } : undefined),
    enabled: showtimes.length > 0,
  });

  const hallsShowingMovie = useMemo(() => {
    if (!showtimes.length) return [];
    const hallById = new Map(allHalls.map((h) => [h.id, h]));
    const groups = new Map<number, { hall: Hall | null; hallName: string; shows: Showtime[] }>();
    for (const show of showtimes) {
      const existing = groups.get(show.hall);
      if (existing) {
        existing.shows.push(show);
      } else {
        groups.set(show.hall, { hall: hallById.get(show.hall) ?? null, hallName: show.hall_name || "Hall", shows: [show] });
      }
    }
    return Array.from(groups.values()).sort((a, b) => {
      const da = a.hall?.distance_km ?? Number.POSITIVE_INFINITY;
      const db = b.hall?.distance_km ?? Number.POSITIVE_INFINITY;
      return da - db;
    });
  }, [showtimes, allHalls]);

  // Pick what to play: a free full movie when released, otherwise the trailer.
  const player = useMemo(() => {
    if (!movie) return null;
    const fullMovie = movie.released
      ? movie.streamingLinks.find((s) => s.embed_url)
      : undefined;
    const trailer = movie.trailers.find((t) => t.embed_url) || movie.trailers[0];
    const embed =
      fullMovie?.embed_url ||
      trailer?.embed_url ||
      (movie.trailerId ? `https://www.youtube.com/embed/${movie.trailerId}` : null);
    return embed ? { embed, isFullMovie: Boolean(fullMovie) } : null;
  }, [movie]);

  useEffect(() => {
    if (movie) {
      document.title = `${movie.titleNepali} (${movie.title}) - Nepali Cinema`;
      catalogAPI.recordMovieClick(movie.numericId, "unknown");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movie?.numericId]);

  if (isLoading || !movie) {
    return (
      <Layout>
        <Skeleton className="h-[60vh] w-full" />
      </Layout>
    );
  }

  const inWatchlist = isInWatchlist(movie.numericId);
  const favorited = isFavorite(movie.numericId);

  const handleWatchlist = () => toggleWatchlist(movie.numericId);
  const handleFavorite = () => toggleFavorite(movie.numericId);

  return (
    <Layout>
      <Seo
        title={`${movie.title}${movie.year ? ` (${movie.year})` : ""}`}
        description={movie.synopsis || `${movie.title} — Nepali film details, ratings and showtimes.`}
        image={movie.posterImage || movie.backdropImage}
        path={`/movie/${movie.numericId}`}
        type="video.movie"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Movie",
          name: movie.title,
          ...(movie.year ? { datePublished: String(movie.year) } : {}),
          ...(movie.languages[0] ? { inLanguage: movie.languages[0] } : {}),
          ...(movie.posterImage ? { image: movie.posterImage } : {}),
          ...(movie.synopsis ? { description: movie.synopsis } : {}),
          ...(movie.director ? { director: { "@type": "Person", name: movie.director } } : {}),
          genre: movie.genres,
          ...(movie.rating > 0
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: movie.rating,
                  bestRating: 5,
                  ratingCount: Math.max(movie.votes, 1),
                },
              }
            : {}),
        }}
      />
      <div className="relative min-h-screen bg-background">
        {/* Hero Backdrop */}
        <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
          {movie.backdropImage ? (
            <img
              src={movie.backdropImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-overlay"
            />
          ) : (
            <div className="absolute inset-0 bg-primary/10" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="container relative -mt-[40vh] px-4 pb-24 md:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-48 shrink-0 overflow-hidden rounded-xl shadow-2xl md:w-64 lg:w-72"
            >
              {movie.posterImage ? (
                <img src={movie.posterImage} alt={movie.title} className="w-full object-cover aspect-[2/3]" />
              ) : (
                <div className="flex aspect-[2/3] w-full flex-col items-center justify-center bg-gradient-to-br from-primary/30 to-secondary text-center">
                  <h3 className="font-serif text-2xl font-bold">{movie.titleNepali}</h3>
                </div>
              )}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-1 space-y-4 pb-4"
            >
              <h1 className="font-serif text-4xl font-bold md:text-5xl lg:text-6xl">
                {movie.titleNepali}
              </h1>
              <p className="text-xl text-muted-foreground md:text-2xl">{movie.title}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                {movie.status && (
                  <Badge variant={movie.status === "NOW_SHOWING" ? "default" : "secondary"}>
                    {STATUS_LABEL[movie.status] ?? movie.status}
                  </Badge>
                )}
                <span className="rounded bg-secondary px-2 py-1">{movie.year}</span>
                <span className="text-muted-foreground">{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
                {movie.director && <span className="text-muted-foreground">Directed by {movie.director}</span>}
              </div>

              <div className="flex flex-wrap gap-2">
                {movie.genres.map(g => (
                  <span key={g} className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">{g}</span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button
                  size="lg"
                  className="h-12 px-8 text-base font-semibold"
                  onClick={() => setTrailerOpen(true)}
                  disabled={!player}
                >
                  <Play className="mr-2 h-5 w-5 fill-current" />
                  {player?.isFullMovie ? "Watch Full Movie" : player ? "Watch Trailer" : "No video yet"}
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-6" onClick={handleWatchlist}>
                  {inWatchlist ? <Check className="mr-2 h-5 w-5" /> : <Plus className="mr-2 h-5 w-5" />}
                  {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
                </Button>
                <Button
                  size="lg"
                  variant={favorited ? "default" : "outline"}
                  className="h-12 px-6"
                  onClick={handleFavorite}
                >
                  <Heart className={`mr-2 h-5 w-5 ${favorited ? "fill-current" : ""}`} />
                  {favorited ? "Favorited" : "Favorite"}
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 grid gap-12 md:grid-cols-3">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="mb-4 font-serif text-2xl font-bold">Synopsis</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{movie.synopsisNepali}</p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">{movie.synopsis}</p>
              </section>

              <section>
                <h2 className="mb-4 font-serif text-2xl font-bold">Cast</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {movie.cast.map(c => (
                    <div key={c.name} className="flex items-center gap-3 rounded-lg bg-card p-3 shadow-sm border border-border/50">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <UserIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {showtimes.length > 0 && (
                <section>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="flex items-center gap-2 font-serif text-2xl font-bold">
                      <MapPin className="h-5 w-5 text-primary" /> Showing at these halls
                    </h2>
                    {!userLoc && (
                      <Button variant="outline" size="sm" onClick={findNearestHalls} disabled={locating}>
                        {locating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Navigation className="mr-2 h-4 w-4" />}
                        Find nearest halls
                      </Button>
                    )}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {hallsShowingMovie.map((group) => (
                      <div key={group.hall?.id ?? group.hallName} className="rounded-lg border bg-card p-4">
                        {/* Hall details */}
                        <div className="mb-3 border-b pb-3">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-base font-bold">{group.hall?.name ?? group.hallName}</h3>
                            {group.hall?.distance_km != null && (
                              <Badge variant="secondary" className="shrink-0 gap-1">
                                <Navigation className="h-3 w-3" /> {group.hall.distance_km} km
                              </Badge>
                            )}
                          </div>
                          {group.hall && (
                            <p className="mt-1 flex items-start gap-1 text-sm text-muted-foreground">
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              {group.hall.address}, {group.hall.city}
                            </p>
                          )}
                        </div>
                        {/* Movie shows */}
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Movie shows</p>
                          {group.shows.map((show) => (
                            <div key={show.id} className="flex flex-wrap items-center gap-2 text-sm">
                              <Badge variant="outline" className="gap-1">
                                <CalendarClock className="h-3 w-3" /> {show.show_date}
                              </Badge>
                              <Badge variant="secondary">{show.start_time.slice(0, 5)}</Badge>
                              <span className="ml-auto font-medium text-primary">Rs. {Number(show.ticket_price)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section>
                <h2 className="mb-4 flex items-center gap-2 font-serif text-2xl font-bold">
                  Reviews
                </h2>
                <ReviewList reviews={reviews} loading={reviewsLoading} />
              </section>
            </div>

            <div className="space-y-8">
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-serif text-lg font-bold mb-4">Ratings</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl font-bold text-primary">{movie.rating.toFixed(1)}</div>
                  <div>
                    <RatingStars rating={movie.rating} />
                    <p className="text-sm text-muted-foreground mt-1">{movie.votes.toLocaleString()} votes</p>
                  </div>
                </div>

                <ReviewForm myReview={myReview} submitReview={submitReview} submitPending={submitPending} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={trailerOpen} onOpenChange={setTrailerOpen}>
        <DialogContent className="max-w-4xl p-0 bg-black border-none overflow-hidden aspect-video">
          {player ? (
            <iframe
              className="h-full w-full"
              src={`${player.embed}${player.embed.includes("?") ? "&" : "?"}autoplay=1&rel=0`}
              title={`${player.isFullMovie ? "Full movie" : "Trailer"}: ${movie.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-white">
              <Film className="mb-4 h-16 w-16 text-primary/50" />
              <p className="text-muted-foreground">No video available yet for {movie.titleNepali}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
