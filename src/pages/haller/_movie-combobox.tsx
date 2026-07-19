import { useEffect, useRef, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type ApiMovie, searchAPI } from "@/services/api";

/**
 * Debounced search-as-you-type movie picker. The catalogue is far too large
 * (hundreds of movies) for a plain unfiltered <select> — this searches the
 * live catalogue via the same endpoint Browse uses, so any movie the admin
 * has added is findable regardless of how it sorts by default.
 */
export function MovieCombobox({
  selectedLabel,
  onSelect,
}: {
  selectedLabel: string;
  onSelect: (movie: ApiMovie) => void;
}) {
  const [inputValue, setInputValue] = useState(selectedLabel);
  const [results, setResults] = useState<ApiMovie[]>([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(selectedLabel);
  }, [selectedLabel]);

  useEffect(() => {
    const q = inputValue.trim();
    if (q.length < 2 || q === selectedLabel) {
      setResults([]);
      return;
    }
    let cancelled = false;
    setSearching(true);
    const timer = setTimeout(async () => {
      try {
        const found = await searchAPI.movies(q);
        if (!cancelled) setResults(found);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [inputValue, selectedLabel]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative space-y-1.5" ref={boxRef}>
      <Label>Movie</Label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="Search movies by name…"
          className="pl-9"
        />
      </div>
      {open && (
        <div className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-md border bg-popover shadow-lg">
          {searching ? (
            <div className="flex items-center justify-center p-3 text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Searching…
            </div>
          ) : inputValue.trim().length < 2 ? (
            <p className="p-3 text-sm text-muted-foreground">Type at least 2 letters of a movie name.</p>
          ) : results.length === 0 ? (
            <p className="p-3 text-sm text-muted-foreground">No movies found.</p>
          ) : (
            results.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onSelect(m);
                  setInputValue(m.name);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm hover:bg-muted"
              >
                <span className="truncate">{m.name}</span>
                <span className="ml-2 shrink-0 text-xs text-muted-foreground">{m.status.replace(/_/g, " ")}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
