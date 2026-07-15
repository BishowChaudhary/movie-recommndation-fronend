import { useState } from "react";
import { GoogleMap, MarkerF, InfoWindowF } from "@react-google-maps/api";
import { Loader2 } from "lucide-react";
import type { Hall } from "@/services/api";
import { KATHMANDU, isGoogleMapsConfigured, useGoogleMaps } from "./useGoogleMaps";

const CONTAINER_STYLE = { width: "100%", height: "380px", borderRadius: "0.75rem" };

/** Map of cinema halls with an optional "you are here" marker. */
export function HallsMap({
  halls,
  userLocation,
}: {
  halls: Hall[];
  userLocation: { lat: number; lng: number } | null;
}) {
  const { isLoaded, loadError } = useGoogleMaps();
  const [active, setActive] = useState<number | null>(null);

  if (!isGoogleMapsConfigured || loadError) return null;
  if (!isLoaded) {
    return (
      <div className="flex h-[380px] items-center justify-center rounded-xl border bg-muted/30">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const center = userLocation ?? KATHMANDU;

  return (
    <GoogleMap
      mapContainerStyle={CONTAINER_STYLE}
      center={center}
      zoom={userLocation ? 13 : 12}
      options={{ streetViewControl: false, mapTypeControl: false }}
    >
      {userLocation && (
        <MarkerF
          position={userLocation}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: "#2563eb",
            fillOpacity: 1,
            strokeColor: "#fff",
            strokeWeight: 2,
          }}
          title="You are here"
        />
      )}

      {halls.map((hall) => {
        const lat = Number(hall.latitude);
        const lng = Number(hall.longitude);
        if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
        return (
          <MarkerF
            key={hall.id}
            position={{ lat, lng }}
            onClick={() => setActive(hall.id)}
          >
            {active === hall.id && (
              <InfoWindowF position={{ lat, lng }} onCloseClick={() => setActive(null)}>
                <div className="space-y-0.5 text-sm text-zinc-900">
                  <p className="font-semibold">{hall.name}</p>
                  <p className="text-xs text-zinc-600">{hall.address}, {hall.city}</p>
                  {typeof hall.distance_km === "number" && (
                    <p className="text-xs font-medium text-blue-600">{hall.distance_km} km away</p>
                  )}
                </div>
              </InfoWindowF>
            )}
          </MarkerF>
        );
      })}
    </GoogleMap>
  );
}
