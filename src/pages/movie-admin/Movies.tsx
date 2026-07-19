import { useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Edit, Film, Filter, Loader2, Plus, Search, Star, Trash2, TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { adminMoviesAPI, type AdminMovie } from "@/services/adminApi";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { extractApiErrorMessage } from "@/services/api";

const STATUS_COLORS: Record<string, string> = {
  DRAFT: "bg-muted text-muted-foreground",
  UPCOMING: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  NOW_SHOWING: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  RELEASED: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  ARCHIVED: "bg-muted text-muted-foreground",
};

export default function AdminMovies() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const params: Record<string, string> = {};
  if (search) params.q = search;
  if (statusFilter !== "all") params.status = statusFilter;

  const { data, isLoading } = useQuery({
    queryKey: ["admin-movies", params],
    queryFn: () => adminMoviesAPI.list(params),
  });

  const deleteMutation = useMutation({
    mutationFn: adminMoviesAPI.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-movies"] });
      toast.success("Movie deleted");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const toggleFeatured = useMutation({
    mutationFn: adminMoviesAPI.markFeatured,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-movies"] }),
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const toggleTrending = useMutation({
    mutationFn: adminMoviesAPI.markTrending,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-movies"] }),
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const movies: AdminMovie[] = data?.results ?? [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Movies</h1>
            <p className="text-sm text-muted-foreground">{data?.count ?? 0} total movies</p>
          </div>
          <div className="ml-auto">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/movie-admin/movies/create">
                <Plus className="mr-2 h-4 w-4" /> Add Movie
              </Link>
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-border bg-card pl-9 text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 border-border bg-card text-foreground">
              <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-border bg-card">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="UPCOMING">Upcoming</SelectItem>
              <SelectItem value="NOW_SHOWING">Now Showing</SelectItem>
              <SelectItem value="RELEASED">Released</SelectItem>
              <SelectItem value="ARCHIVED">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-xl border bg-card overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : movies.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground">
              <Film className="h-10 w-10" />
              <p>No movies found</p>
              <Button asChild variant="outline" size="sm" className="border-border">
                <Link href="/movie-admin/movies/create">Add your first movie</Link>
              </Button>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b bg-background">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Movie
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground md:table-cell">
                    Language
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground lg:table-cell">
                    Release
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Status
                  </th>
                  <th className="hidden px-4 py-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground sm:table-cell">
                    Rating
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {movies.map((movie) => (
                  <tr key={movie.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {movie.poster ? (
                          <img
                            src={movie.poster}
                            alt={movie.name}
                            className="h-10 w-8 rounded object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-8 items-center justify-center rounded bg-muted">
                            <Film className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-foreground">{movie.name}</p>
                          <p className="text-xs text-muted-foreground">{movie.cast_count ?? 0} cast members</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      {movie.language}
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                      {movie.release_date}
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={`text-xs ${STATUS_COLORS[movie.status] ?? ""}`}>
                        {movie.status}
                      </Badge>
                    </td>
                    <td className="hidden px-4 py-3 text-center sm:table-cell">
                      <span className="flex items-center justify-center gap-1 text-yellow-600 dark:text-yellow-400">
                        <Star className="h-3 w-3 fill-current" />
                        {movie.average_rating}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => toggleFeatured.mutate(movie.id)}
                          title="Toggle Featured"
                          className={`rounded p-1.5 transition-colors ${
                            movie.is_featured ? "text-yellow-600 dark:text-yellow-400" : "text-muted-foreground hover:text-yellow-600 dark:hover:text-yellow-400"
                          }`}
                        >
                          <Star className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => toggleTrending.mutate(movie.id)}
                          title="Toggle Trending"
                          className={`rounded p-1.5 transition-colors ${
                            movie.is_trending ? "text-primary" : "text-muted-foreground hover:text-primary"
                          }`}
                        >
                          <TrendingUp className="h-4 w-4" />
                        </button>
                        <Link
                          href={`/movie-admin/movies/${movie.id}/edit`}
                          className="rounded p-1.5 text-muted-foreground transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${movie.name}"?`))
                              deleteMutation.mutate(movie.id);
                          }}
                          className="rounded p-1.5 text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
