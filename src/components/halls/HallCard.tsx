import { Hall } from "@/data/movies";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Navigation, Star } from "lucide-react";

export function HallCard({ hall, nearest }: { hall: Hall; nearest?: boolean }) {
  const hasDistance = hall.distance > 0;
  return (
    <Card
      className={`overflow-hidden transition-all hover:shadow-md ${
        nearest ? "border-primary ring-1 ring-primary/40" : "border-primary/10"
      }`}
    >
      <CardHeader className="bg-muted/50 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg font-bold">
              {hall.name}
              {nearest && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  <Star className="h-3 w-3" /> Nearest
                </span>
              )}
            </CardTitle>
            <div className="mt-1 flex items-center text-sm text-muted-foreground">
              <MapPin className="mr-1 h-3 w-3" />
              {hall.location}, {hall.city}
            </div>
          </div>
          {hasDistance && (
            <div className="flex shrink-0 items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
              <Navigation className="mr-1 h-3 w-3" />
              {hall.distance.toFixed(1)} km
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {hall.amenities.map((amenity) => (
              <span key={amenity} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium">
                {amenity}
              </span>
            ))}
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium">Today's Showtimes</p>
            <div className="flex flex-wrap gap-2">
              {hall.showtimes[0]?.times.map((time) => (
                <button
                  key={time}
                  className="rounded-md border border-primary/20 bg-background px-3 py-1.5 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
