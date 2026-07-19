import { useEffect, useRef, useState } from "react";
import { Loader2, LocateFixed, MapPin, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mapsAPI, type PlaceSuggestion } from "@/services/api";
import { roundCoordinate } from "@/lib/utils";

/** Everything the hall form needs once a place is chosen. */
export interface ResolvedPlace {
  latitude: number;
  longitude: number;
  place_id: string | null;
  name: string;
  formatted_address: string;
  city: string;
  district: string;
  province: string;
}

/**
 * Geo-location search with a suggestion dropdown (Google Places, server-side).
 *
 * The owner types a place name; we debounce and show matches in a dropdown.
 * Selecting one resolves the full address parts (city/district/province) via the
 * existing reverse-geocode helper and hands a complete {@link ResolvedPlace} to
 * the parent, which persists latitude/longitude/google_place_id with the hall.
 */
export function LocationSearch({
  onResolved,
  selectedLabel,
}: {
  onResolved: (place: ResolvedPlace) => void;
  selectedLabel?: string | null;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [notConfigured, setNotConfigured] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // Debounced text search.
  useEffect(() => {
    const q = query.trim();
    if (q.length < 3) {
      setResults([]);
      return;
    }
    let cancelled = false;
    setSearching(true);
    const timer = setTimeout(async () => {
      try {
        const found = await mapsAPI.searchPlaces(q);
        if (cancelled) return;
        setResults(found);
        setOpen(true);
        setNotConfigured(false);
      } catch (err) {
        if (cancelled) return;
        const status = (err as { response?: { status?: number } })?.response?.status;
        if (status === 503) setNotConfigured(true);
        setResults([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  // Close the dropdown when clicking outside.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const resolveAndEmit = async (lat: number, lng: number, base: Partial<ResolvedPlace>) => {
    setResolving(true);
    try {
      const loc = await mapsAPI.resolveLocation(lat, lng);
      onResolved({
        latitude: lat,
        longitude: lng,
        place_id: base.place_id ?? null,
        name: base.name ?? "",
        formatted_address: base.formatted_address || loc.formatted_address,
        city: loc.city,
        district: loc.district,
        province: loc.province,
      });
    } catch {
      // Reverse-geocode is best-effort; still emit the coordinates we have.
      onResolved({
        latitude: lat,
        longitude: lng,
        place_id: base.place_id ?? null,
        name: base.name ?? "",
        formatted_address: base.formatted_address ?? "",
        city: "",
        district: "",
        province: "",
      });
    } finally {
      setResolving(false);
    }
  };

  const pick = async (place: PlaceSuggestion) => {
    setOpen(false);
    setQuery(place.name);
    await resolveAndEmit(place.latitude, place.longitude, {
      place_id: place.place_id,
      name: place.name,
      formatted_address: place.formatted_address,
    });
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setLocating(false);
        await resolveAndEmit(roundCoordinate(pos.coords.latitude), roundCoordinate(pos.coords.longitude), {
          name: "My location",
        });
        toast.success("Location detected.");
      },
      () => {
        toast.error("Allow location permission to detect your position.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  return (
    <div className="space-y-2" ref={boxRef}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length && setOpen(true)}
            placeholder="Search your hall location (e.g. QFX Civil Mall, Sundhara)…"
            className="pl-9 pr-9"
            autoComplete="off"
          />
          {searching ? (
            <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          ) : query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setResults([]);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          )}

          {/* Suggestions dropdown */}
          {open && results.length > 0 && (
            <ul className="absolute z-50 mt-1 max-h-72 w-full overflow-auto rounded-md border bg-popover p-1 shadow-lg">
              {results.map((place) => (
                <li key={place.place_id}>
                  <button
                    type="button"
                    onClick={() => pick(place)}
                    className="flex w-full items-start gap-2 rounded-sm px-2 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{place.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {place.formatted_address}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Button type="button" variant="outline" onClick={useMyLocation} disabled={locating}>
          {locating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LocateFixed className="mr-2 h-4 w-4" />}
          Use my location
        </Button>
      </div>

      {notConfigured && (
        <p className="text-xs text-destructive">
          Location search is unavailable right now. You can still enter latitude/longitude manually below.
        </p>
      )}
      {resolving && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Loader2 className="h-3 w-3 animate-spin" /> Resolving address details…
        </p>
      )}
      {selectedLabel && !resolving && (
        <p className="text-xs text-muted-foreground">
          Selected: <span className="font-medium text-foreground">{selectedLabel}</span>
        </p>
      )}
    </div>
  );
}
