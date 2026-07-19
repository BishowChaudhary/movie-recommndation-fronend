import { useRef } from "react";
import { Movie } from "@/data/movies";
import { MovieCard } from "./MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieClickSource } from "@/services/api";

export function MovieCarousel({
  movies,
  title,
  source = "homepage",
}: {
  movies: Movie[];
  title?: string;
  source?: MovieClickSource;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  if (!movies.length) return null;

  return (
    <div className="relative space-y-4">
      {title && (
        <div className="flex items-center justify-between px-4 md:px-8">
          <h2 className="font-serif text-2xl font-bold text-foreground">{title}</h2>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" onClick={() => scroll("left")} className="h-8 w-8 rounded-full">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll("right")} className="h-8 w-8 rounded-full">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
      
      <div 
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:px-8 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {movies.map((movie) => (
          <div key={movie.id} className="min-w-[140px] max-w-[140px] md:min-w-[180px] md:max-w-[180px] snap-start shrink-0">
            <MovieCard movie={movie} source={source} />
          </div>
        ))}
      </div>
    </div>
  );
}
