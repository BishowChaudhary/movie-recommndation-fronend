import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { useMovies } from "@/hooks/useMovies";
import { MovieCarousel } from "@/components/movies/MovieCarousel";

const DECADES = [
  { id: "60s", title: "The Classics (1960s)", desc: "The dawn of Nepali cinema. Black and white magic." },
  { id: "90s", title: "The Golden Era (1990s)", desc: "The era of blockbuster romances and patriotic anthems." },
  { id: "2010s", title: "The Indie Wave (2010s)", desc: "A revolution in storytelling. Gritty, real, and unapologetic." },
];

export default function Decades() {
  const { data: movies } = useMovies();

  useEffect(() => {
    document.title = "Eras - Nepali Cinema";
  }, []);

  return (
    <Layout>
      <div className="container px-4 py-12 md:px-8 space-y-16">
        <header className="max-w-2xl">
          <h1 className="font-serif text-4xl font-bold mb-4">Journey Through Time</h1>
          <p className="text-lg text-muted-foreground">Explore the evolution of Kollywood. From the earliest black-and-white classics to the modern indie wave that changed everything.</p>
        </header>

        <div className="space-y-20 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/20 before:to-transparent">
          {DECADES.map((decade) => {
            const decadeMovies = movies?.filter(m => m.decade === decade.id) || [];
            
            return (
              <div key={decade.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary/20 text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 backdrop-blur-sm relative left-[-3px] md:left-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-4 md:ml-0 p-6 rounded-2xl bg-card border shadow-sm">
                  <h2 className="font-serif text-2xl font-bold mb-2 text-primary">{decade.title}</h2>
                  <p className="text-muted-foreground mb-6">{decade.desc}</p>
                  
                  {decadeMovies.length > 0 ? (
                    <MovieCarousel movies={decadeMovies} source="genre_page" />
                  ) : (
                    <p className="text-sm text-muted-foreground italic">Curating titles...</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
