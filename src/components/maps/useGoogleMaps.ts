import { useJsApiLoader, type Libraries } from "@react-google-maps/api";

// Stable references so the loader doesn't re-initialise on every render.
const LIBRARIES: Libraries = ["places"];
const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || "";

/** Kathmandu valley — sensible default centre for a Nepali cinema app. */
export const KATHMANDU = { lat: 27.7172, lng: 85.324 };

export const isGoogleMapsConfigured = Boolean(GOOGLE_MAPS_API_KEY);

export function useGoogleMaps() {
  return useJsApiLoader({
    id: "muvmandu-google-maps",
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: LIBRARIES,
  });
}
