import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  Clock3,
  Flame,
  Heart,
  Landmark,
  Laugh,
  Loader2,
  RefreshCw,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mapApiMovie } from "@/lib/movieMappers";
import { recommendationsAPI } from "@/services/api";

const MOODS = [
  {
    value: "FUNNY",
    label: "Need a Laugh",
    description: "Comedy, light romance, family fun",
    icon: Laugh,
    tone: "border-yellow-500/40 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
  },
  {
    value: "ROMANTIC",
    label: "Romantic",
    description: "Love stories, songs, warm emotions",
    icon: Heart,
    tone: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  },
  {
    value: "ACTION",
    label: "Action & Thrill",
    description: "Fast, tense, high-energy movies",
    icon: Flame,
    tone: "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300",
  },
  {
    value: "FAMILY",
    label: "Family",
    description: "Easy picks for everyone at home",
    icon: Users,
    tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    value: "EMOTIONAL",
    label: "Emotional",
    description: "Drama, touching stories, deeper feelings",
    icon: Sparkles,
    tone: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  {
    value: "MOTIVATIONAL",
    label: "Feel Good",
    description: "Hopeful, inspiring, uplifting movies",
    icon: Shield,
    tone: "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  },
  {
    value: "HISTORICAL",
    label: "Historical",
    description: "Epic, patriotic, period stories",
    icon: Landmark,
    tone: "border-amber-600/40 bg-amber-600/10 text-amber-800 dark:text-amber-300",
  },
  {
    value: "HORROR",
    label: "Dark Mystery",
    description: "Horror, mystery, suspense",
    icon: Clock3,
    tone: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
];

export default function MoodPicker() {
  const [selectedMood, setSelectedMood] = useState("FUNNY");
  const selected = useMemo(
    () => MOODS.find((mood) => mood.value === selectedMood) || MOODS[0],
    [selectedMood],
  );

  const {
    data = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["recommendations", "mood", selectedMood],
    queryFn: () => recommendationsAPI.byMood(selectedMood),
    staleTime: 60_000,
  });

  useEffect(() => {
    document.title = `${selected.label} Movies - MuvMandu`;
  }, [selected.label]);

  const movies = useMemo(() => data.map(mapApiMovie), [data]);
  const SelectedIcon = selected.icon;

  return (
    <Layout>
      <div className="container px-4 py-8 md:px-8">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge variant="outline" className="mb-3 gap-2">
              <SelectedIcon className="h-4 w-4" />
              Mood based recommendations
            </Badge>
            <h1 className="font-serif text-3xl font-bold md:text-4xl">Movies for {selected.label}</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{selected.description}</p>
          </div>
          <Button variant="outline" onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
            Refresh
          </Button>
        </header>

        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MOODS.map((mood) => {
            const Icon = mood.icon;
            const active = selectedMood === mood.value;
            return (
              <button
                key={mood.value}
                type="button"
                onClick={() => setSelectedMood(mood.value)}
                className={`min-h-24 rounded-md border p-4 text-left transition-colors ${
                  active ? mood.tone : "bg-card hover:border-primary/50"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <Icon className="h-5 w-5" />
                  {active && <Badge variant="secondary">Selected</Badge>}
                </div>
                <span className="block font-serif text-lg font-bold">{mood.label}</span>
                <span className={`mt-1 block text-sm ${active ? "" : "text-muted-foreground"}`}>
                  {mood.description}
                </span>
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <div className="flex min-h-80 items-center justify-center rounded-md border bg-card">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : isError ? (
          <div className="rounded-md border border-destructive/30 bg-destructive/10 p-6">
            <div className="mb-3 flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <h2 className="font-serif text-xl font-bold">Mood recommendations unavailable</h2>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">Please refresh or try another mood.</p>
            <Button variant="outline" onClick={() => refetch()}>Try again</Button>
          </div>
        ) : movies.length ? (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-bold">{movies.length} matches</h2>
              {isFetching && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
            </div>
            <MovieGrid movies={movies} source="genre_page" />
          </section>
        ) : (
          <div className="rounded-md border border-dashed bg-muted/20 p-8 text-center">
            <h2 className="mb-2 font-serif text-2xl font-bold">No matches yet</h2>
            <p className="text-muted-foreground">Try another mood or add mood tags to movies from admin.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
