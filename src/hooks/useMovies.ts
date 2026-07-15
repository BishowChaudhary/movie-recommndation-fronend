import { useQuery } from "@tanstack/react-query";
import { catalogAPI, hallsAPI, searchAPI } from "@/services/api";
import { mapApiHall, mapApiMovie, mapApiMovieDetail } from "@/lib/movieMappers";

export function useMovies(options?: { limit?: number; sort?: "trending" | "rating" | "newest" }) {
  return useQuery({
    queryKey: ["movies", options],
    queryFn: async () => {
      const ordering =
        options?.sort === "trending"
          ? "-popularity_score"
          : options?.sort === "rating"
            ? "-average_rating"
            : options?.sort === "newest"
              ? "-release_date"
              : undefined;
      const apiMovies = await catalogAPI.movies(ordering ? { ordering } : undefined);
      const result = apiMovies.map(mapApiMovie);
      return options?.limit ? result.slice(0, options.limit) : result;
    },
  });
}

export function useMovie(id: string) {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: async () => mapApiMovieDetail(await catalogAPI.movie(id)),
    enabled: !!id,
  });
}

export function useSearch(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: async () => {
      if (!query) return [];
      const apiMovies = await searchAPI.movies(query);
      return apiMovies.map(mapApiMovie);
    },
    enabled: query.length > 0,
  });
}

export function useHalls(movieId?: string) {
  return useQuery({
    queryKey: ["halls", movieId],
    queryFn: async () => {
      const apiHalls = await hallsAPI.list();
      return apiHalls.map(mapApiHall);
    },
  });
}
