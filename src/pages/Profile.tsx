import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  CalendarClock,
  CheckCircle,
  Crosshair,
  Film,
  Heart,
  Loader2,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  authAPI,
  ApiMovie,
  libraryAPI,
  mediaUrl,
  PlaylistStatus,
  RecommendationItem,
  recommendationsAPI,
  WatchlistItem,
} from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import { useLibrary } from "@/hooks/useLibrary";
import { roundCoordinate } from "@/lib/utils";

const STATUS_OPTIONS: Array<{ value: PlaylistStatus; label: string }> = [
  { value: "TO_WATCH", label: "Herna baki" },
  { value: "WATCHING", label: "Adhi hereko" },
  { value: "WATCHED", label: "Herisakeko" },
  { value: "ON_HOLD", label: "Pachi herne" },
  { value: "DROPPED", label: "Chhodne" },
];

const normalizeRecommendations = (
  results: RecommendationItem[] | ApiMovie[] | undefined,
  message?: string,
): RecommendationItem[] => {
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

export default function Profile() {
  const { user, logout, isAuthenticated, refreshUser } = useAuth();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [province, setProvince] = useState("");
  const [detecting, setDetecting] = useState(false);

  useEffect(() => {
    document.title = "Profile - MuvMandu";
    if (!isAuthenticated) setLocation("/login");
  }, [isAuthenticated, setLocation]);

  useEffect(() => {
    setCity(user?.profile?.city || "");
    setDistrict(user?.profile?.district || "");
    setProvince(user?.profile?.province || "");
  }, [user]);

  const { data: favorites = [], isLoading: favoritesLoading } = useQuery({
    queryKey: ["favorites"],
    queryFn: libraryAPI.favorites,
    enabled: isAuthenticated,
  });

  const { data: playlist = [], isLoading: playlistLoading } = useQuery({
    queryKey: ["watchlist"],
    queryFn: libraryAPI.watchlist,
    enabled: isAuthenticated,
  });

  const {
    data: recommendationData,
    isLoading: recommendationsLoading,
    isFetching: recommendationsFetching,
    refetch: refetchRecommendations,
  } = useQuery({
    queryKey: ["recommendations", "home"],
    queryFn: () => recommendationsAPI.home(true),
    enabled: isAuthenticated && Boolean(user?.onboarding_completed),
    retry: false,
  });

  const profileImageMutation = useMutation({
    mutationFn: authAPI.updateAccount,
    onSuccess: async () => {
      await refreshUser();
      toast.success("Profile image updated");
    },
  });

  const profileMutation = useMutation({
    mutationFn: authAPI.updateProfile,
    onSuccess: async () => {
      await refreshUser();
      toast.success("Location updated");
    },
  });

  const playlistMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<WatchlistItem> }) =>
      libraryAPI.updateWatchlist(id, {
        status: payload.status,
        progress_percent: payload.progress_percent,
        planned_watch_at: payload.planned_watch_at,
        notes: payload.notes,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["watchlist"] });
      toast.success("Playlist updated");
    },
  });

  const removePlaylistMutation = useMutation({
    mutationFn: libraryAPI.removeWatchlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["watchlist"] });
      toast.success("Removed from playlist");
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: libraryAPI.removeFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast.success("Removed from favorites");
    },
  });

  const stats = useMemo(() => {
    return {
      favorites: favorites.length,
      toWatch: playlist.filter((item) => item.status === "TO_WATCH").length,
      watching: playlist.filter((item) => item.status === "WATCHING").length,
      watched: playlist.filter((item) => item.status === "WATCHED").length,
    };
  }, [favorites, playlist]);

  const recommendationItems = useMemo(
    () => normalizeRecommendations(recommendationData?.results, recommendationData?.message).slice(0, 6),
    [recommendationData],
  );

  if (!user) return null;

  const RoleIcon = user.role === "HALL_OWNER" ? Building2 : Film;
  const roleLabel = user.role === "HALL_OWNER" ? "Hall owner" : user.role === "SUPER_ADMIN" ? "Super admin" : "Viewer";

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("profile_image", file);
    profileImageMutation.mutate(formData);
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser");
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setDetecting(false);
        profileMutation.mutate({
          latitude: String(roundCoordinate(position.coords.latitude)),
          longitude: String(roundCoordinate(position.coords.longitude)),
          city,
          district,
          province,
        });
      },
      () => {
        setDetecting(false);
        toast.error("Could not detect location. Please allow location permission.");
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  const saveLocation = () => {
    profileMutation.mutate({ city, district, province });
  };

  const image = mediaUrl(user.profile_image);

  return (
    <Layout>
      <div className="container px-4 py-8 md:px-8">
        <div className="mb-5">
          <ApiErrorLogPanel />
        </div>

        <section className="mb-6 rounded-lg border bg-card p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-primary/10 text-primary">
              {image ? (
                <img src={image} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <UserIcon className="h-11 w-11" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <h1 className="mb-1 font-serif text-3xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">{user.email}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <span className="inline-flex items-center gap-2 rounded-md border px-3 py-1">
                  <RoleIcon className="h-4 w-4" />
                  {roleLabel}
                </span>
                <span className="inline-flex items-center gap-2 rounded-md border px-3 py-1">
                  <CheckCircle className="h-4 w-4" />
                  {user.onboarding_completed ? "Persona complete" : "Persona pending"}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
              <Button asChild variant="outline">
                <Label htmlFor="profile-image" className="cursor-pointer">
                  {profileImageMutation.isPending ? "Uploading..." : "Change image"}
                </Label>
              </Button>
              <Input id="profile-image" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </div>
          </div>
        </section>

        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <Stat label="Favorites" value={stats.favorites} />
          <Stat label="Herna baki" value={stats.toWatch} />
          <Stat label="Adhi hereko" value={stats.watching} />
          <Stat label="Herisakeko" value={stats.watched} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-6">
            <section className="rounded-lg border bg-card p-5">
              <h2 className="mb-4 font-serif text-2xl font-bold">Recommendation setup</h2>
              <p className="mb-5 text-sm text-muted-foreground">
                Update persona, duration, mood, language, and viewing style for better recommendations.
              </p>
              <Button asChild>
                <Link href="/onboarding">{user.onboarding_completed ? "Update setup" : "Complete setup"}</Link>
              </Button>
              {user.onboarding_completed && (
                <Button asChild variant="outline" className="mt-2">
                  <Link href="/recommendations">Open For You</Link>
                </Button>
              )}
            </section>

            <section className="rounded-lg border bg-card p-5">
              <h2 className="mb-4 flex items-center gap-2 font-serif text-2xl font-bold">
                <MapPin className="h-5 w-5" />
                Location
              </h2>
              <div className="space-y-3">
                <Input placeholder="City" value={city} onChange={(event) => setCity(event.target.value)} />
                <Input placeholder="District" value={district} onChange={(event) => setDistrict(event.target.value)} />
                <Input placeholder="Province" value={province} onChange={(event) => setProvince(event.target.value)} />
                <div className="text-xs text-muted-foreground">
                  Lat: {user.profile?.latitude || "not set"} | Lng: {user.profile?.longitude || "not set"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={detectLocation} disabled={detecting || profileMutation.isPending}>
                    {detecting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Crosshair className="mr-2 h-4 w-4" />}
                    Detect
                  </Button>
                  <Button onClick={saveLocation} disabled={profileMutation.isPending}>
                    Save
                  </Button>
                </div>
              </div>
            </section>
          </aside>

          <main className="space-y-6">
            <section className="rounded-lg border bg-card p-5">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold">For You</h2>
                  <p className="text-sm text-muted-foreground">Your best movie picks from the recommendation profile.</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => refetchRecommendations()}
                  disabled={!user.onboarding_completed || recommendationsFetching}
                >
                  {recommendationsFetching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                  Refresh
                </Button>
              </div>

              {!user.onboarding_completed ? (
                <div className="rounded-md border border-dashed bg-muted/20 p-6">
                  <p className="mb-4 text-sm text-muted-foreground">
                    Complete the quick setup once, then your recommendations will appear here.
                  </p>
                  <Button asChild>
                    <Link href="/onboarding">Complete setup</Link>
                  </Button>
                </div>
              ) : recommendationsLoading ? (
                <div className="flex min-h-48 items-center justify-center">
                  <Loader2 className="h-7 w-7 animate-spin text-primary" />
                </div>
              ) : recommendationItems.length ? (
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {recommendationItems.map((item) => (
                    <RecommendationPreviewCard key={item.movie.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="rounded-md border border-dashed bg-muted/20 p-6">
                  <p className="mb-4 text-sm text-muted-foreground">
                    No personal picks yet. Update your taste profile and refresh.
                  </p>
                  <Button asChild variant="outline">
                    <Link href="/onboarding">Update setup</Link>
                  </Button>
                </div>
              )}
            </section>

            <section className="rounded-lg border bg-card p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-bold">My movie playlist</h2>
                {playlistLoading && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
              </div>
              {playlist.length ? (
                <div className="space-y-3">
                  {playlist.map((item) => (
                    <PlaylistRow
                      key={item.id}
                      item={item}
                      onUpdate={(payload) => playlistMutation.mutate({ id: item.id, payload })}
                      onRemove={() => removePlaylistMutation.mutate(item.id)}
                    />
                  ))}
                </div>
              ) : (
                <Empty message="No saved movies yet. Open recommendations and save movies into your playlist." />
              )}
            </section>

            <section className="rounded-lg border bg-card p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-bold">Favorites</h2>
                {favoritesLoading && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
              </div>
              {favorites.length ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {favorites.map((favorite) => (
                    <div key={favorite.id} className="flex items-center gap-3 rounded-md border bg-background p-3">
                      <Link href={`/movie/${favorite.movie}`} className="h-16 w-11 shrink-0 overflow-hidden rounded-sm bg-muted">
                        {favorite.movie_detail.poster ? (
                          <img
                            src={mediaUrl(favorite.movie_detail.poster)}
                            alt={favorite.movie_detail.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Heart className="h-4 w-4 fill-primary text-primary" />
                          </div>
                        )}
                      </Link>
                      <Link href={`/movie/${favorite.movie}`} className="min-w-0 flex-1 hover:text-primary">
                        <p className="truncate font-medium">{favorite.movie_detail.name}</p>
                        <p className="text-xs text-muted-foreground">{favorite.movie_detail.language}</p>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFavoriteMutation.mutate(favorite.movie)}
                        disabled={removeFavoriteMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Remove favorite</span>
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty message="Favorite movies will appear here." />
              )}
            </section>
          </main>
        </div>
      </div>
    </Layout>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-serif text-3xl font-bold">{value}</p>
    </div>
  );
}

function RecommendationPreviewCard({ item }: { item: RecommendationItem }) {
  const {
    isFavorite,
    isInWatchlist,
    toggleFavorite,
    toggleWatchlist,
    favoritePending,
    watchlistPending,
  } = useLibrary();
  const movie = item.movie;
  const rating = Number.parseFloat(movie.average_rating || "0");
  const poster = mediaUrl(movie.poster);
  const favorited = isFavorite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <article className="rounded-md border bg-background p-3">
      <div className="flex gap-3">
        <Link href={`/movie/${movie.id}`} className="h-24 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
          {poster ? (
            <img src={poster} alt={movie.name} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-2 text-center text-xs font-semibold">
              {movie.name}
            </div>
          )}
        </Link>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-start justify-between gap-2">
            <Link href={`/movie/${movie.id}`} className="line-clamp-2 font-medium hover:text-primary">
              {movie.name}
            </Link>
            <Badge variant="secondary">{Math.round(item.score)}%</Badge>
          </div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>{movie.language}</span>
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-current text-yellow-500" />
              {rating.toFixed(1)}
            </span>
          </div>
          <p className="line-clamp-2 text-xs text-muted-foreground">{item.reason}</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button
          variant={inWatchlist ? "default" : "outline"}
          size="sm"
          onClick={() => toggleWatchlist(movie.id)}
          disabled={watchlistPending}
        >
          {watchlistPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
          {inWatchlist ? "Saved" : "Playlist"}
        </Button>
        <Button
          variant={favorited ? "default" : "outline"}
          size="sm"
          onClick={() => toggleFavorite(movie.id)}
          disabled={favoritePending}
        >
          {favoritePending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Heart className={`mr-2 h-4 w-4 ${favorited ? "fill-current" : ""}`} />}
          {favorited ? "Favorited" : "Favorite"}
        </Button>
      </div>
    </article>
  );
}

function PlaylistRow({
  item,
  onUpdate,
  onRemove,
}: {
  item: WatchlistItem;
  onUpdate: (payload: Partial<WatchlistItem>) => void;
  onRemove: () => void;
}) {
  const plannedValue = item.planned_watch_at ? item.planned_watch_at.slice(0, 16) : "";

  return (
    <div className="rounded-md border bg-background p-3">
      <div className="mb-3 flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{item.movie_detail.name}</p>
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
            <Badge variant="outline">{item.status_label}</Badge>
            <span>{item.progress_percent}% complete</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onRemove}>
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Remove playlist item</span>
        </Button>
      </div>

      <div className="grid gap-2 md:grid-cols-[1fr_120px_1fr]">
        <select
          value={item.status}
          onChange={(event) => onUpdate({ status: event.target.value as PlaylistStatus })}
          className="h-10 rounded-md border bg-card px-3 text-sm"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <Input
          type="number"
          min={0}
          max={100}
          value={item.progress_percent}
          onChange={(event) => onUpdate({ progress_percent: Number(event.target.value) })}
        />
        <div className="relative">
          <CalendarClock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="datetime-local"
            className="pl-9"
            value={plannedValue}
            onChange={(event) => onUpdate({ planned_watch_at: event.target.value ? new Date(event.target.value).toISOString() : null })}
          />
        </div>
      </div>
      <Input
        className="mt-2"
        placeholder="Note: kaile herne, sanga herne, etc."
        defaultValue={item.notes}
        onBlur={(event) => onUpdate({ notes: event.target.value })}
      />
    </div>
  );
}

function Empty({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-dashed bg-muted/20 p-8 text-center text-sm text-muted-foreground">
      {message}
    </div>
  );
}
