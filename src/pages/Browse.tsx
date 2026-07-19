import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/layout/Layout";
import { useMovies, useSearch } from "@/hooks/useMovies";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Seo } from "@/components/Seo";
import { catalogAPI, interactionsAPI } from "@/services/api";

const GENRES = ["Action", "Comedy", "Drama", "Romance", "Thriller", "War", "Political"];
const DECADES = ["60s", "70s", "80s", "90s", "2000s", "2010s", "2020s"];

export default function Browse() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [genre, setGenre] = useState<string>("all");
  const [decade, setDecade] = useState<string>("all");
  const [sort, setSort] = useState<"trending" | "rating" | "newest">("trending");

  useEffect(() => {
    document.title = "Browse - Nepali Cinema";
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: searchResults, isLoading: searching } = useSearch(debouncedSearch);
  const { data: movies, isLoading: loading } = useMovies({ sort });
  const { data: catalogGenres } = useQuery({
    queryKey: ["genres"],
    queryFn: catalogAPI.genres,
    staleTime: 5 * 60_000,
  });
  const genreIdByName = useMemo(() => {
    const map = new Map<string, number>();
    (catalogGenres || []).forEach((g) => map.set(g.name.toLowerCase(), g.id));
    return map;
  }, [catalogGenres]);

  const handleGenreChange = (value: string) => {
    setGenre(value);
    const genreId = genreIdByName.get(value.toLowerCase());
    if (genreId) interactionsAPI.recordGenreClick(genreId);
  };

  const displayMovies = debouncedSearch ? searchResults : movies;

  const filteredMovies = displayMovies?.filter(m => {
    if (genre !== "all" && !m.genres.includes(genre)) return false;
    if (decade !== "all" && m.decade !== decade) return false;
    return true;
  });

  return (
    <Layout>
      <Seo
        title="Browse Nepali Films"
        description="Browse the full catalog of Nepali movies — filter by genre and decade, search, and sort by trending, rating or newest."
        path="/browse"
      />
      <div className="container px-4 py-8 md:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="font-serif text-3xl font-bold">Browse Catalog</h1>
          
          <div className="flex flex-1 flex-col gap-4 sm:flex-row md:max-w-2xl md:justify-end">
            <div className="relative flex-1 sm:max-w-xs">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search movies, directors..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={genre} onValueChange={handleGenreChange}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  {GENRES.map(g => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={decade} onValueChange={setDecade}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Decade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Eras</SelectItem>
                  {DECADES.map(d => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sort} onValueChange={(v: any) => setSort(v)}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="trending">Trending</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {loading || searching ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[2/3] w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <MovieGrid movies={filteredMovies || []} source={debouncedSearch ? "search" : "homepage"} />
        )}
      </div>
    </Layout>
  );
}
