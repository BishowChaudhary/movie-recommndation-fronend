import type { Movie, Hall as UiHall } from "@/data/movies";
import {
  mediaUrl,
  type ApiMovie,
  type ApiMovieDetail,
  type ApiStreamingLink,
  type ApiTrailer,
  type Hall as ApiHall,
} from "@/services/api";

/** Backend movie status enriched onto the UI movie for detail pages. */
export interface UiMovieDetail extends Movie {
  numericId: number;
  status: string;
  trailers: ApiTrailer[];
  streamingLinks: ApiStreamingLink[];
  released: boolean;
}

export function decadeFromYear(year: number): string {
  if (!year || Number.isNaN(year)) return "";
  if (year >= 2000) return `${Math.floor(year / 10) * 10}s`;
  return `${String(Math.floor(year / 10) * 10).slice(-2)}s`;
}

export function mapApiMovie(api: ApiMovie): Movie {
  const year = api.release_date ? new Date(api.release_date).getFullYear() : 0;
  return {
    id: String(api.id),
    title: api.name,
    titleNepali: api.name,
    year,
    decade: decadeFromYear(year),
    runtime: api.duration_minutes,
    genres: (api.genres || []).map((g) => g.name),
    languages: api.language ? [api.language] : [],
    synopsis: "",
    synopsisNepali: "",
    director: api.director_name || "",
    cast: [],
    rating: parseFloat(api.average_rating) || 0,
    votes: api.total_reviews || 0,
    posterImage: mediaUrl(api.poster),
    backdropImage: mediaUrl(api.poster),
    trailerId: "",
    moods: api.moods || [],
    popularityScore: api.popularity_score || 0,
  };
}

export function mapApiMovieDetail(api: ApiMovieDetail): UiMovieDetail {
  const base = mapApiMovie(api);
  const officialTrailer =
    api.trailers?.find((t) => t.is_official) || api.trailers?.[0];
  return {
    ...base,
    titleNepali: api.title_nepali || api.name,
    synopsis: api.description || api.short_description || "",
    synopsisNepali: api.story_summary || api.short_description || api.description || "",
    backdropImage: mediaUrl(api.cover_image) || mediaUrl(api.poster),
    cast: (api.cast || []).map((c) => ({ name: c.name, role: c.known_for || "Cast" })),
    director: api.director?.name || api.director_name || "",
    trailerId: officialTrailer?.youtube_video_id || "",
    numericId: api.id,
    status: api.status,
    trailers: api.trailers || [],
    streamingLinks: api.streaming_links || [],
    released: api.status === "RELEASED",
  };
}

export function mapApiHall(api: ApiHall): UiHall {
  return {
    id: String(api.id),
    name: api.name,
    location: api.address,
    city: api.city,
    distance: 0,
    screens: api.total_screens,
    amenities: [],
    showtimes: [],
  };
}
