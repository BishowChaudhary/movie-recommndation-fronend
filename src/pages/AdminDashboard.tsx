import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, Film, Heart, Loader2, Plus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { catalogAPI, extractApiErrorMessage, libraryAPI } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [movieName, setMovieName] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("Nepali");
  const [releaseDate, setReleaseDate] = useState("");
  const [duration, setDuration] = useState(120);
  const [moods, setMoods] = useState("DRAMA,FAMILY");
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [genreName, setGenreName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Super Admin Dashboard - MuvMandu";
    if (!isAuthenticated) setLocation("/login");
  }, [isAuthenticated, setLocation]);

  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  const { data: genres = [], isLoading: genresLoading } = useQuery({
    queryKey: ["genres"],
    queryFn: catalogAPI.genres,
    enabled: isAuthenticated,
  });

  const { data: movies = [], isLoading: moviesLoading } = useQuery({
    queryKey: ["admin-movies"],
    queryFn: () => catalogAPI.movies(),
    enabled: isAuthenticated,
  });

  const { data: favorites = [] } = useQuery({
    queryKey: ["favorites"],
    queryFn: libraryAPI.favorites,
    enabled: isAuthenticated,
  });

  const { data: watchlist = [] } = useQuery({
    queryKey: ["watchlist"],
    queryFn: libraryAPI.watchlist,
    enabled: isAuthenticated,
  });

  const stats = useMemo(() => ({
    movies: movies.length,
    genres: genres.length,
    favorites: favorites.length,
    playlist: watchlist.length,
  }), [favorites.length, genres.length, movies.length, watchlist.length]);

  const createGenreMutation = useMutation({
    mutationFn: catalogAPI.createGenre,
    onSuccess: (genre) => {
      queryClient.invalidateQueries({ queryKey: ["genres"] });
      setSelectedGenres((prev) => [...prev, genre.id]);
      setGenreName("");
      toast.success("Genre created");
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  const createMovieMutation = useMutation({
    mutationFn: catalogAPI.createMovie,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-movies"] });
      setMovieName("");
      setDescription("");
      setReleaseDate("");
      setSelectedGenres([]);
      toast.success("Movie added to catalog");
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  if (!user) return null;

  if (!isSuperAdmin) {
    return (
      <Layout>
        <div className="container px-4 py-16 md:px-8">
          <div className="rounded-lg border bg-card p-8 text-center">
            <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
            <h1 className="mb-2 font-serif text-3xl font-bold">Super admin only</h1>
            <p className="mb-6 text-muted-foreground">Only SUPER_ADMIN users can add movies dynamically.</p>
            <Button asChild>
              <Link href="/">Go home</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const createGenre = () => {
    setError(null);
    if (!genreName.trim()) return;
    createGenreMutation.mutate({ name: genreName.trim(), description: "", icon: "" });
  };

  const createMovie = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!movieName.trim() || !description.trim() || !releaseDate || !selectedGenres.length) {
      setError("Movie name, description, release date, and at least one genre are required.");
      return;
    }

    createMovieMutation.mutate({
      name: movieName,
      description,
      language,
      release_date: releaseDate,
      duration_minutes: duration,
      status: "RELEASED",
      is_featured: false,
      is_active: true,
      moods: moods.split(",").map((item) => item.trim().toUpperCase()).filter(Boolean),
      genre_ids: selectedGenres,
    });
  };

  return (
    <Layout>
      <div className="container px-4 py-8 md:px-8">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4" />
              Super admin
            </div>
            <h1 className="font-serif text-3xl font-bold md:text-4xl">Movie catalog dashboard</h1>
            <p className="mt-2 text-muted-foreground">Add movies, create genres, and monitor library activity.</p>
          </div>
        </header>

        <div className="mb-4">
          <ApiErrorLogPanel />
        </div>

        {error && (
          <div className="mb-4 flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-destructive" />
            <p className="text-sm font-medium text-destructive">{error}</p>
          </div>
        )}

        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <Stat label="Movies" value={stats.movies} />
          <Stat label="Genres" value={stats.genres} />
          <Stat label="Favorites" value={stats.favorites} />
          <Stat label="Playlist items" value={stats.playlist} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-lg border bg-card p-5">
            <h2 className="mb-4 font-serif text-2xl font-bold">Add movie</h2>
            <form onSubmit={createMovie} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="movie-name">Movie name</Label>
                  <Input id="movie-name" value={movieName} onChange={(event) => setMovieName(event.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Input id="language" value={language} onChange={(event) => setLanguage(event.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="release-date">Release date</Label>
                  <Input id="release-date" type="date" value={releaseDate} onChange={(event) => setReleaseDate(event.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input id="duration" type="number" min={30} value={duration} onChange={(event) => setDuration(Number(event.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="moods">Moods</Label>
                  <Input id="moods" value={moods} onChange={(event) => setMoods(event.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Genres</Label>
                {genresLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {genres.map((genre) => {
                      const selected = selectedGenres.includes(genre.id);
                      return (
                        <button
                          key={genre.id}
                          type="button"
                          onClick={() => setSelectedGenres((prev) => selected ? prev.filter((id) => id !== genre.id) : [...prev, genre.id])}
                          className={`rounded-md border px-3 py-2 text-sm ${selected ? "border-primary bg-primary text-primary-foreground" : "bg-background"}`}
                        >
                          {genre.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <Button type="submit" disabled={createMovieMutation.isPending}>
                {createMovieMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                Add movie
              </Button>
            </form>
          </section>

          <aside className="space-y-6">
            <section className="rounded-lg border bg-card p-5">
              <h2 className="mb-4 font-serif text-2xl font-bold">Create genre</h2>
              <div className="flex gap-2">
                <Input value={genreName} onChange={(event) => setGenreName(event.target.value)} placeholder="Drama, Thriller..." />
                <Button onClick={createGenre} disabled={createGenreMutation.isPending}>
                  <Plus className="h-4 w-4" />
                  <span className="sr-only">Create genre</span>
                </Button>
              </div>
            </section>

            <section className="rounded-lg border bg-card p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-bold">Latest catalog</h2>
                {moviesLoading && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
              </div>
              <div className="space-y-3">
                {movies.slice(0, 8).map((movie) => (
                  <div key={movie.id} className="flex items-center gap-3 rounded-md border bg-background p-3">
                    <Film className="h-5 w-5 shrink-0 text-primary" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{movie.name}</p>
                      <p className="text-xs text-muted-foreground">{movie.language} | {movie.duration_minutes} min</p>
                    </div>
                    <Badge variant="outline">
                      <Heart className="mr-1 h-3 w-3" />
                      {movie.total_reviews}
                    </Badge>
                  </div>
                ))}
              </div>
            </section>
          </aside>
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
