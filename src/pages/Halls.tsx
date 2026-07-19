import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/layout/Layout";
import { HallCard } from "@/components/halls/HallCard";
import { HallsMap } from "@/components/maps/HallsMap";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { hallsAPI, mapsAPI } from "@/services/api";
import { mapApiHall } from "@/lib/movieMappers";
import { Seo } from "@/components/Seo";
import { useAuth } from "@/contexts/AuthContext";
import { roundCoordinate } from "@/lib/utils";

export default function Halls() {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    document.title = "Cinema Halls - Nepali Cinema";
  }, []);

  // When the user shares location, the backend sorts halls by distance.
  const { data: halls = [], isLoading } = useQuery({
    queryKey: ["public-halls", userLoc],
    queryFn: () =>
      hallsAPI.list(
        userLoc ? { lat: String(userLoc.lat), lng: String(userLoc.lng) } : undefined,
      ),
  });

  const findNearMe = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latitude = roundCoordinate(pos.coords.latitude);
        const longitude = roundCoordinate(pos.coords.longitude);
        setUserLoc({ lat: latitude, lng: longitude });
        setLocating(false);
        toast.success("Showing halls nearest to you.");
        // Opportunistically save location for recommendation proximity
        // scoring, using the permission the user already just granted here
        // — no separate prompt anywhere else in the app.
        if (isAuthenticated) {
          mapsAPI.saveUserLocation(latitude, longitude).catch(() => {});
        }
      },
      () => {
        toast.error("Allow location permission to find halls near you.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  const q = search.toLowerCase();
  const filtered = halls.filter(
    (h) =>
      h.name.toLowerCase().includes(q) ||
      h.city.toLowerCase().includes(q) ||
      h.address.toLowerCase().includes(q),
  );

  return (
    <Layout>
      <Seo
        title="Cinema Halls Near You"
        description="Find cinema halls across Nepal showing the latest films. See locations on the map and discover halls nearest to you."
        path="/halls"
      />
      <div className="container px-4 py-12 md:px-8">
        <div className="max-w-2xl mb-8">
          <h1 className="font-serif text-4xl font-bold mb-4">Find a Cinema</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Discover where your favorite Nepali films are playing near you.
          </p>

          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search halls or locations..."
                className="pl-9 h-12"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button className="h-12 px-6" variant="outline" onClick={findNearMe} disabled={locating}>
              {locating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MapPin className="mr-2 h-4 w-4" />}
              Near Me
            </Button>
          </div>
        </div>

        <div className="mb-10">
          <HallsMap halls={filtered} userLocation={userLoc} />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-muted animate-pulse" />
            ))
          ) : filtered.length ? (
            filtered.map((hall, index) => (
              <HallCard
                key={hall.id}
                nearest={Boolean(userLoc) && index === 0 && typeof hall.distance_km === "number"}
                hall={{
                  ...mapApiHall(hall),
                  distance: typeof hall.distance_km === "number" ? hall.distance_km : 0,
                }}
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No halls found matching your search.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
