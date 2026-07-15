import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { useMovies } from "@/hooks/useMovies";
import { MovieCarousel } from "@/components/movies/MovieCarousel";
import { Link } from "wouter";
import { CalendarDays, Info, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Seo } from "@/components/Seo";
import { useQuery } from "@tanstack/react-query";
import { advertisementsAPI, mediaUrl } from "@/services/api";

export default function Home() {
  const { data: heroAds = [], isLoading: loadingHeroAds } = useQuery({
    queryKey: ["advertisements", "home-hero"],
    queryFn: () => advertisementsAPI.list({ placement: "HOME_HERO", page_size: "5" }),
    retry: false,
  });
  const { data: trending, isLoading: loadingTrending } = useMovies({ sort: "trending", limit: 10 });
  const { data: topRated, isLoading: loadingTop } = useMovies({ sort: "rating", limit: 10 });
  const { data: newest, isLoading: loadingNew } = useMovies({ sort: "newest", limit: 10 });

  useEffect(() => {
    document.title = "Nepali Cinema - A love letter to Nepali film";
  }, []);

  const heroAd = heroAds[0];
  const heroMovie = heroAd ? undefined : trending?.[0];

  useEffect(() => {
    if (!heroAd?.id) return;
    void advertisementsAPI.impression(heroAd.id).catch(() => undefined);
  }, [heroAd?.id]);

  const recordHeroAdClick = () => {
    if (!heroAd) return;
    void advertisementsAPI.click(heroAd.id).catch(() => undefined);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    if (hour < 22) return "Good evening";
    return "Late night";
  };

  const formatRuntime = (minutes?: number | null) => {
    if (!minutes) return "";
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  };

  const formatReleaseDate = (date?: string | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Layout>
      <Seo
        title=""
        description="A love letter to Nepali film — discover trending, top-rated and newest Nepali movies, get personalized picks, and find showtimes near you."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-background">
        {loadingHeroAds || (!heroAd && loadingTrending) ? (
          <Skeleton className="h-full w-full rounded-none" />
        ) : heroAd ? (
          <>
            {mediaUrl(heroAd.hero_image || heroAd.banner_image || heroAd.movie_cover || heroAd.movie_poster) ? (
              <img
                src={mediaUrl(heroAd.hero_image || heroAd.banner_image || heroAd.movie_cover || heroAd.movie_poster)}
                alt={heroAd.title}
                className="absolute inset-0 h-full w-full object-cover opacity-75"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

            <div className="container relative flex h-full flex-col justify-end px-4 pb-24 md:px-8 md:pb-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-3xl space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    Promoted
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Upcoming movie
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
                    {heroAd.subtitle || heroAd.movie_name}
                  </p>
                  <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                    {heroAd.title}
                  </h1>
                  {heroAd.movie_title_nepali && heroAd.movie_title_nepali !== heroAd.title && (
                    <p className="mt-2 text-xl font-medium text-muted-foreground">
                      {heroAd.movie_title_nepali}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-foreground/85">
                  {heroAd.movie_release_date && <span>{formatReleaseDate(heroAd.movie_release_date)}</span>}
                  {heroAd.movie_runtime_minutes && (
                    <>
                      <span>•</span>
                      <span>{formatRuntime(heroAd.movie_runtime_minutes)}</span>
                    </>
                  )}
                  {heroAd.movie_genres.length > 0 && (
                    <>
                      <span>•</span>
                      <div className="flex gap-2">
                        {heroAd.movie_genres.slice(0, 2).map((genre) => (
                          <span key={genre.id} className="text-primary">{genre.name}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <p className="line-clamp-3 max-w-2xl text-base text-muted-foreground md:text-lg">
                  {heroAd.description || `A new promotional spotlight for ${heroAd.movie_name}.`}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Button asChild size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/20">
                    <Link href={heroAd.destination_path} onClick={recordHeroAdClick}>
                      <Play className="mr-2 h-5 w-5 fill-current" />
                      {heroAd.cta_label || "More Info"}
                    </Link>
                  </Button>
                  {heroAd.secondary_cta_label && (
                    <Button asChild size="lg" variant="secondary" className="h-12 px-8 text-base font-semibold backdrop-blur-md">
                      <Link href={heroAd.destination_path} onClick={recordHeroAdClick}>
                        <Info className="mr-2 h-5 w-5" />
                        {heroAd.secondary_cta_label}
                      </Link>
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        ) : heroMovie ? (
          <>
            {heroMovie.backdropImage ? (
              <img
                src={heroMovie.backdropImage}
                alt={heroMovie.title}
                className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-overlay"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
            
            <div className="container relative flex h-full flex-col justify-end px-4 pb-24 md:px-8 md:pb-32">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-2xl space-y-4"
              >
                <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
                  {getGreeting()}
                </div>
                
                <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                  {heroMovie.titleNepali}
                </h1>
                <p className="text-xl font-medium text-muted-foreground">{heroMovie.title}</p>
                
                <div className="flex items-center gap-4 text-sm font-medium text-foreground/80">
                  <span>{heroMovie.year}</span>
                  <span>•</span>
                  <span>{Math.floor(heroMovie.runtime / 60)}h {heroMovie.runtime % 60}m</span>
                  <span>•</span>
                  <div className="flex gap-2">
                    {heroMovie.genres.slice(0, 2).map(g => (
                      <span key={g} className="text-primary">{g}</span>
                    ))}
                  </div>
                </div>
                
                <p className="line-clamp-3 max-w-lg text-base text-muted-foreground md:text-lg">
                  {heroMovie.synopsis}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Button asChild size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/20">
                    <Link href={`/movie/${heroMovie.id}`}>
                      <Play className="mr-2 h-5 w-5 fill-current" /> Play Trailer
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="h-12 px-8 text-base font-semibold backdrop-blur-md">
                    <Link href={`/movie/${heroMovie.id}`}>
                      <Info className="mr-2 h-5 w-5" /> More Info
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </>
        ) : (
          <Skeleton className="h-full w-full rounded-none" />
        )}
      </section>

      {/* Carousels */}
      <div className="relative z-10 -mt-12 space-y-12 pb-24 md:-mt-20 md:space-y-16">
        {loadingTrending ? (
          <div className="px-4 md:px-8"><Skeleton className="h-[280px] w-full" /></div>
        ) : (
          <MovieCarousel movies={trending || []} title="Trending Now" />
        )}
        
        {loadingTop ? (
          <div className="px-4 md:px-8"><Skeleton className="h-[280px] w-full" /></div>
        ) : (
          <MovieCarousel movies={topRated || []} title="Top Rated Classics" />
        )}
        
        {loadingNew ? (
          <div className="px-4 md:px-8"><Skeleton className="h-[280px] w-full" /></div>
        ) : (
          <MovieCarousel movies={newest || []} title="New Releases" />
        )}
      </div>
    </Layout>
  );
}
