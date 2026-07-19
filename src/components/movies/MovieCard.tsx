import { Link } from "wouter";
import { Movie } from "@/data/movies";
import { Heart, Star, Plus, Check } from "lucide-react";
import { useLibrary } from "@/hooks/useLibrary";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { catalogAPI, MovieClickSource } from "@/services/api";

export function MovieCard({ movie, source = "unknown" }: { movie: Movie; source?: MovieClickSource }) {
  const { isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist, favoritePending, watchlistPending } = useLibrary();
  const movieId = Number(movie.id);
  const inWatchlist = isInWatchlist(movieId);
  const favorited = isFavorite(movieId);

  const handleCardClick = () => {
    catalogAPI.recordMovieClick(movieId, source);
  };

  const handleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movieId);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movieId);
  };

  return (
    <Link href={`/movie/${movie.id}`} onClick={handleCardClick}>
      <motion.div 
        className="group relative flex flex-col gap-2 cursor-pointer"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-muted shadow-md">
          {movie.posterImage ? (
            <img
              src={movie.posterImage}
              alt={movie.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-secondary p-4 text-center">
              <h3 className="font-serif text-xl font-bold">{movie.titleNepali}</h3>
              <p className="text-sm text-muted-foreground">{movie.title}</p>
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          
          <div className="absolute right-2 top-2 z-10 flex flex-col gap-2 opacity-100 sm:scale-0 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:scale-100 sm:group-hover:opacity-100">
            <Button
              size="icon"
              variant={favorited ? "default" : "secondary"}
              className="h-8 w-8 rounded-full shadow-lg"
              onClick={handleFavorite}
              disabled={favoritePending}
            >
              <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
              <span className="sr-only">{favorited ? "Remove favorite" : "Add favorite"}</span>
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full shadow-lg"
              onClick={handleWatchlist}
              disabled={watchlistPending}
            >
              {inWatchlist ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              <span className="sr-only">{inWatchlist ? "Remove from watchlist" : "Add to watchlist"}</span>
            </Button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex flex-wrap gap-1">
              {movie.genres.slice(0, 2).map(g => (
                <span key={g} className="rounded-sm bg-primary/90 px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground backdrop-blur-sm">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1 px-1">
          <h3 className="line-clamp-1 font-serif text-base font-semibold leading-tight group-hover:text-primary transition-colors">
            {movie.titleNepali} <span className="font-sans text-sm font-normal text-muted-foreground ml-1">{movie.title}</span>
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{movie.year}</span>
            <span>•</span>
            <div className="flex items-center text-yellow-500">
              <Star className="mr-1 h-3 w-3 fill-current" />
              <span className="font-medium text-foreground/80">{movie.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
