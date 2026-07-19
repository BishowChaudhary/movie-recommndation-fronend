import { Movie } from "@/data/movies";
import { MovieCard } from "./MovieCard";
import { MovieClickSource } from "@/services/api";

export function MovieGrid({ movies, source = "homepage" }: { movies: Movie[]; source?: MovieClickSource }) {
  if (!movies.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-xl font-serif text-muted-foreground">No movies found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} source={source} />
      ))}
    </div>
  );
}
