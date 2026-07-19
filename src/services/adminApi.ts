import axios, { AxiosInstance } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:8000/api/v1`;
const ADMIN_API_BASE = API_BASE_URL + "/movie-admin";

const adminClient: AxiosInstance = axios.create({
  baseURL: ADMIN_API_BASE,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

const ADMIN_TOKEN_KEY = "admin_access_token";
const ADMIN_REFRESH_KEY = "admin_refresh_token";
const ADMIN_USER_KEY = "admin_user";

adminClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(ADMIN_TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

adminClient.interceptors.response.use(
  (r) => r,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refresh = localStorage.getItem(ADMIN_REFRESH_KEY);
        if (!refresh) {
          clearAdminAuth();
          window.location.href = "/movie-admin/login";
          return Promise.reject(error);
        }
        // Admin login issues standard SimpleJWT tokens against the shared
        // accounts.User table, so refresh must hit the generic auth endpoint —
        // movie_admin/urls.py has no auth/token/refresh/ route of its own.
        const res = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, { refresh });
        localStorage.setItem(ADMIN_TOKEN_KEY, res.data.access);
        // ROTATE_REFRESH_TOKENS + BLACKLIST_AFTER_ROTATION are enabled server-side,
        // so the old refresh token is now invalid — persist the new one too, or the
        // next 401 will fail permanently instead of refreshing again.
        if (res.data.refresh) {
          localStorage.setItem(ADMIN_REFRESH_KEY, res.data.refresh);
        }
        original.headers.Authorization = `Bearer ${res.data.access}`;
        return adminClient(original);
      } catch {
        clearAdminAuth();
        window.location.href = "/movie-admin/login";
      }
    }
    return Promise.reject(error);
  },
);

export const clearAdminAuth = () => {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_REFRESH_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
};

export const storeAdminAuth = (access: string, refresh: string, user: AdminUser) => {
  localStorage.setItem(ADMIN_TOKEN_KEY, access);
  localStorage.setItem(ADMIN_REFRESH_KEY, refresh);
  localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
};

export const getStoredAdminUser = (): AdminUser | null => {
  try {
    const raw = localStorage.getItem(ADMIN_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

// ── Types ─────────────────────────────────────────────────────────────────────

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  is_staff: boolean;
  profile_image?: string | null;
  created_at: string;
}

export interface DashboardStats {
  total_movies: number;
  active_movies: number;
  upcoming_movies: number;
  draft_movies: number;
  total_genres: number;
  total_cast: number;
  total_directors: number;
  total_hallers: number;
  pending_haller_applications: number;
  pending_hall_approvals: number;
  total_halls: number;
  today_shows: number;
  featured_movies: number;
  trending_movies: number;
  top_movie: { id: number; title: string } | null;
  recent_activities: ActivityLog[];
}

export interface ActivityLog {
  id: number;
  admin_name: string;
  action_type: string;
  module_name: string;
  object_name?: string;
  created_at: string;
}

export interface MovieType { id: number; name: string; slug: string; description?: string; is_active: boolean; }
export interface MovieLanguage { id: number; name: string; slug: string; is_active: boolean; }
export interface MovieCategory { id: number; name: string; slug: string; description?: string; icon?: string; is_active: boolean; subcategory_count?: number; }
export interface MovieSubCategory { id: number; category: number; category_name: string; name: string; slug: string; description?: string; is_active: boolean; }
export interface Genre { id: number; name: string; slug: string; description?: string; icon?: string; is_featured: boolean; is_active: boolean; movie_count?: number; }
export interface MovieMood { id: number; name: string; slug: string; description?: string; emoji_or_icon?: string; is_active: boolean; }

export interface Cast {
  id: number; name: string; slug: string;
  profile_image?: string | null; bio?: string; nationality?: string;
  gender?: string; date_of_birth?: string; known_for?: string;
  facebook_url?: string; instagram_url?: string; imdb_url?: string;
  is_active: boolean; created_at: string;
}

export interface Director {
  id: number; name: string; slug: string;
  profile_image?: string | null; bio?: string; nationality?: string;
  gender?: string; date_of_birth?: string; known_for?: string;
  facebook_url?: string; instagram_url?: string;
  is_active: boolean; created_at: string;
}

export interface Producer { id: number; name: string; slug: string; profile_image?: string | null; company_name?: string; bio?: string; is_active: boolean; }
export interface Writer { id: number; name: string; slug: string; profile_image?: string | null; bio?: string; is_active: boolean; }

export interface MovieCastEntry {
  id?: number; cast: number; cast_name?: string; cast_image?: string;
  character_name?: string; role_type: string;
  character_description?: string; display_order?: number; is_main_cast?: boolean;
}

export interface MovieTrailer {
  id?: number; movie?: number; title?: string; youtube_url: string;
  youtube_video_id?: string; embed_url?: string;
  trailer_type: string; is_official: boolean; display_order?: number; is_active: boolean;
}

export interface MovieMedia {
  id?: number; movie?: number; media_type: string;
  image: string; caption?: string; display_order?: number; is_featured: boolean;
}

export interface AdminMovie {
  id: number;
  title: string; title_nepali?: string; title_english?: string; slug: string;
  short_description?: string; description: string;
  story_summary?: string; main_message?: string; theme?: string;
  movie_type?: MovieType; movie_type_id?: number;
  categories: MovieCategory[]; category_ids?: number[];
  subcategories: MovieSubCategory[]; subcategory_ids?: number[];
  genres: Genre[]; genre_ids?: number[];
  moods: MovieMood[]; mood_ids?: number[];
  language: string; release_year?: number; release_date: string;
  runtime_minutes: number; country: string;
  directors: Director[]; director_ids?: number[];
  producers: Producer[]; producer_ids?: number[];
  writers: Writer[]; writer_ids?: number[];
  movie_cast: MovieCastEntry[];
  poster?: string | null; cover_image?: string | null;
  trailers: MovieTrailer[]; media: MovieMedia[];
  average_rating: string; total_reviews: number;
  total_clicks: number; popularity_score: number;
  status: string; is_featured: boolean; is_trending: boolean;
  is_recommended: boolean; is_active: boolean; priority_score: number;
  meta_title?: string; meta_description?: string; keywords?: string;
  cast_count?: number; created_at: string; updated_at: string;
}

export interface HallerProfile {
  id: number; user: number; user_name: string; user_email: string; user_phone?: string;
  business_name?: string; business_address?: string; pan_number?: string;
  registration_number?: string; contact_phone?: string; contact_email?: string;
  application_status: string; admin_note?: string;
  submitted_at: string; updated_at: string;
  documents: HallDocument[];
  hall_count: number;
}

export interface HallDocument { id: number; doc_type: string; file: string; description?: string; }

export interface AdminHall {
  id: number; owner: number; owner_name: string; owner_email: string;
  name: string; phone: string; email?: string; address: string;
  city: string; district: string; province: string;
  latitude: string; longitude: string;
  google_place_id?: string; google_place_name?: string; google_address?: string;
  approval_status: string; admin_note?: string;
  is_verified: boolean; is_active: boolean;
  screen_count: number; show_count: number;
  cover_image?: string | null; created_at: string;
}

export interface RecommendationRule {
  id: number; name: string; description?: string;
  target_category?: number; target_genre?: number;
  target_mood?: number; target_language?: string; target_city?: string;
  boost_movie?: number; boost_score: number;
  start_date?: string; end_date?: string; is_active: boolean;
}

export interface AdminAdvertisement {
  id: number;
  movie: number;
  movie_name: string;
  movie_title_nepali?: string | null;
  movie_release_year?: number | null;
  movie_release_date?: string | null;
  movie_runtime_minutes?: number | null;
  movie_status?: string | null;
  movie_poster?: string | null;
  movie_cover?: string | null;
  movie_genres: Genre[];
  title: string;
  subtitle?: string;
  description?: string;
  banner_image?: string | null;
  hero_image?: string | null;
  placement: string;
  cta_label: string;
  secondary_cta_label?: string;
  destination_path: string;
  target_city?: string | null;
  target_genre?: number | null;
  start_date: string;
  end_date: string;
  priority: number;
  total_impressions: number;
  total_clicks: number;
  ctr: number;
  is_active: boolean;
  created_at: string;
}

export interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[]; }

const unwrap = <T>(data: Paginated<T> | T[]): T[] => Array.isArray(data) ? data : data.results;

// ── API ───────────────────────────────────────────────────────────────────────

export const adminAuthAPI = {
  login: async (email: string, password: string) => {
    const res = await adminClient.post<{ access: string; refresh: string; user: AdminUser }>(
      "/auth/login/", { email, password }
    );
    storeAdminAuth(res.data.access, res.data.refresh, res.data.user);
    return res.data;
  },
  logout: async () => {
    const refresh = localStorage.getItem(ADMIN_REFRESH_KEY);
    try { if (refresh) await adminClient.post("/auth/logout/", { refresh }); } finally { clearAdminAuth(); }
  },
  me: async (): Promise<AdminUser> => {
    const res = await adminClient.get<AdminUser>("/auth/me/");
    return res.data;
  },
};

export const adminDashboardAPI = {
  stats: async (): Promise<DashboardStats> => (await adminClient.get<DashboardStats>("/dashboard/")).data,
};

export const adminMoviesAPI = {
  list: async (params?: Record<string, string>): Promise<Paginated<AdminMovie>> =>
    (await adminClient.get<Paginated<AdminMovie>>("/movies/", { params })).data,
  get: async (id: number): Promise<AdminMovie> => (await adminClient.get<AdminMovie>(`/movies/${id}/`)).data,
  create: async (data: FormData | Record<string, unknown>): Promise<AdminMovie> =>
    (await adminClient.post<AdminMovie>("/movies/", data, {
      headers: data instanceof FormData ? { "Content-Type": "multipart/form-data" } : {},
    })).data,
  update: async (id: number, data: FormData | Record<string, unknown>): Promise<AdminMovie> =>
    (await adminClient.patch<AdminMovie>(`/movies/${id}/`, data, {
      headers: data instanceof FormData ? { "Content-Type": "multipart/form-data" } : {},
    })).data,
  delete: async (id: number) => adminClient.delete(`/movies/${id}/`),
  publish: async (id: number) => (await adminClient.post(`/movies/${id}/publish/`)).data,
  unpublish: async (id: number) => (await adminClient.post(`/movies/${id}/unpublish/`)).data,
  markFeatured: async (id: number) => (await adminClient.post(`/movies/${id}/mark_featured/`)).data,
  markTrending: async (id: number) => (await adminClient.post(`/movies/${id}/mark_trending/`)).data,
  trailers: async (id: number): Promise<MovieTrailer[]> =>
    (await adminClient.get<MovieTrailer[]>(`/movies/${id}/trailers/`)).data,
  addTrailer: async (id: number, data: Partial<MovieTrailer>): Promise<MovieTrailer> =>
    (await adminClient.post<MovieTrailer>(`/movies/${id}/trailers/`, data)).data,
  media: async (id: number): Promise<MovieMedia[]> =>
    (await adminClient.get<MovieMedia[]>(`/movies/${id}/media/`)).data,
  addMedia: async (id: number, data: FormData): Promise<MovieMedia> =>
    (await adminClient.post<MovieMedia>(`/movies/${id}/media/`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    })).data,
};

const makeCRUD = <T>(base: string) => ({
  list: async (params?: Record<string, string>): Promise<T[]> =>
    unwrap((await adminClient.get<Paginated<T> | T[]>(base + "/", { params })).data),
  get: async (id: number): Promise<T> => (await adminClient.get<T>(`${base}/${id}/`)).data,
  create: async (data: Partial<T>): Promise<T> => (await adminClient.post<T>(base + "/", data)).data,
  update: async (id: number, data: Partial<T>): Promise<T> =>
    (await adminClient.patch<T>(`${base}/${id}/`, data)).data,
  delete: async (id: number) => adminClient.delete(`${base}/${id}/`),
});

export const adminMovieTypesAPI = makeCRUD<MovieType>("/movie-types");
export const adminLanguagesAPI = makeCRUD<MovieLanguage>("/languages");
export const adminCategoriesAPI = makeCRUD<MovieCategory>("/categories");
export const adminSubCategoriesAPI = makeCRUD<MovieSubCategory>("/subcategories");
export const adminGenresAPI = makeCRUD<Genre>("/genres");
export const adminMoodsAPI = makeCRUD<MovieMood>("/moods");
export const adminCastAPI = makeCRUD<Cast>("/casts");
export const adminDirectorsAPI = makeCRUD<Director>("/directors");
export const adminProducersAPI = makeCRUD<Producer>("/producers");
export const adminWritersAPI = makeCRUD<Writer>("/writers");
export const adminRecRulesAPI = makeCRUD<RecommendationRule>("/recommendation-rules");

const multipartHeaders = (data: FormData | Record<string, unknown>) =>
  data instanceof FormData ? { "Content-Type": "multipart/form-data" } : {};

export const adminAdvertisementsAPI = {
  list: async (params?: Record<string, string>): Promise<Paginated<AdminAdvertisement>> =>
    (await adminClient.get<Paginated<AdminAdvertisement>>("/advertisements/", { params })).data,
  get: async (id: number): Promise<AdminAdvertisement> =>
    (await adminClient.get<AdminAdvertisement>(`/advertisements/${id}/`)).data,
  create: async (data: FormData | Record<string, unknown>): Promise<AdminAdvertisement> =>
    (await adminClient.post<AdminAdvertisement>("/advertisements/", data, {
      headers: multipartHeaders(data),
    })).data,
  update: async (id: number, data: FormData | Record<string, unknown>): Promise<AdminAdvertisement> =>
    (await adminClient.patch<AdminAdvertisement>(`/advertisements/${id}/`, data, {
      headers: multipartHeaders(data),
    })).data,
  delete: async (id: number) => adminClient.delete(`/advertisements/${id}/`),
};

export const adminHallersAPI = {
  list: async (status = "PENDING"): Promise<HallerProfile[]> =>
    unwrap((await adminClient.get<Paginated<HallerProfile> | HallerProfile[]>("/hallers/", { params: { status } })).data),
  get: async (id: number): Promise<HallerProfile> => (await adminClient.get<HallerProfile>(`/hallers/${id}/`)).data,
  action: async (id: number, action: string, note = ""): Promise<HallerProfile> =>
    (await adminClient.post<HallerProfile>(`/hallers/${id}/action/`, { action, note })).data,
};

export const adminHallsAPI = {
  list: async (approval_status = "PENDING"): Promise<AdminHall[]> =>
    unwrap((await adminClient.get<Paginated<AdminHall> | AdminHall[]>("/halls/", { params: { approval_status } })).data),
  get: async (id: number): Promise<AdminHall> => (await adminClient.get<AdminHall>(`/halls/${id}/`)).data,
  action: async (id: number, action: string, note = ""): Promise<AdminHall> =>
    (await adminClient.post<AdminHall>(`/halls/${id}/action/`, { action, note })).data,
};

export const adminActivityAPI = {
  list: async (module?: string): Promise<ActivityLog[]> =>
    unwrap((await adminClient.get<Paginated<ActivityLog> | ActivityLog[]>("/activity-log/", {
      params: module ? { module } : undefined,
    })).data),
};

export default adminClient;
