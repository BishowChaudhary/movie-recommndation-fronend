import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:8000/api/v1`;
const API_ERROR_LOG_KEY = "muvmandu_api_error_logs";
export const API_ERROR_LOG_EVENT = "muvmandu-api-error-log";
const API_ORIGIN = API_BASE_URL.replace(/\/api\/v\d+\/?$/, "");
const TOKEN_EXPIRY_SKEW_MS = 30_000;
const AUTH_STORAGE_KEYS = {
  access: "access_token",
  refresh: "refresh_token",
  user: "user",
  accessExpiresAt: "access_token_expires_at",
  refreshExpiresAt: "refresh_token_expires_at",
} as const;
const HALLER_STORAGE_KEYS = {
  access: "haller_access_token",
  refresh: "haller_refresh_token",
  account: "haller_account",
  accessExpiresAt: "haller_access_token_expires_at",
  refreshExpiresAt: "haller_refresh_token_expires_at",
} as const;

type RequestConfigWithMetadata = InternalAxiosRequestConfig & {
  metadata?: { startedAt: number };
  _retry?: boolean;
};

export type UserRole = "USER" | "HALL_OWNER" | "SUPER_ADMIN";

export interface ApiErrorLog {
  id: string;
  timestamp: string;
  method: string;
  url: string;
  status?: number;
  durationMs?: number;
  message: string;
  details?: string;
}

export interface UserProfileDetails {
  id: number;
  user: number;
  city?: string | null;
  district?: string | null;
  province?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  preferred_language?: string;
  bio?: string | null;
}

export interface AuthUserResponse {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  profile_image?: string | null;
  onboarding_completed: boolean;
  profile?: UserProfileDetails | null;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: AuthUserResponse;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  role: "USER" | "HALL_OWNER";
  password: string;
  password_confirm: string;
}

export interface RegisterResponse {
  message: string;
  requires_email_verification: boolean;
  user: AuthUserResponse;
}

export interface VerifyEmailOtpResponse extends Partial<LoginResponse> {
  message: string;
  user: AuthUserResponse;
}

export interface HallerAccountResponse {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "HALL_OWNER";
  is_email_verified: boolean;
  application_status: HallerApplicationStatus;
  created_at: string;
}

export interface HallerRegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  password_confirm: string;
}

export interface HallerRegisterResponse {
  message: string;
  requires_email_verification: boolean;
  haller: HallerAccountResponse;
}

export interface HallerLoginResponse {
  access: string;
  refresh: string;
  access_expires_at?: string;
  refresh_expires_at?: string;
  haller: HallerAccountResponse;
}

export interface HallerVerifyEmailOtpResponse extends HallerLoginResponse {
  message: string;
}

export interface ChoiceOption {
  value: string;
  label: string;
}

export interface UserPreference {
  id: number;
  persona: string;
  persona_choices?: ChoiceOption[];
  favorite_genres: number[];
  favorite_actors: number[];
  favorite_directors: number[];
  preferred_moods: string[];
  mood_choices?: ChoiceOption[];
  preferred_languages: string[];
  preferred_decades: string[];
  viewing_contexts: string[];
  content_warnings_to_avoid: string[];
  watch_modes: string[];
  recommendation_goals: string[];
  pace_preferences: string[];
  availability_preferences: string[];
  preferred_duration_min: number;
  preferred_duration_max: number;
  story_depth: string;
  updated_at: string;
}

export interface UserPreferencePayload {
  persona: string;
  favorite_genres: number[];
  preferred_moods: string[];
  preferred_languages: string[];
  preferred_decades: string[];
  viewing_contexts: string[];
  content_warnings_to_avoid: string[];
  watch_modes: string[];
  recommendation_goals: string[];
  pace_preferences: string[];
  availability_preferences: string[];
  preferred_duration_min: number;
  preferred_duration_max: number;
  story_depth: string;
}

export interface Genre {
  id: number;
  name: string;
  description?: string | null;
  icon?: string | null;
  movie_count?: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiMovie {
  id: number;
  name: string;
  slug: string;
  language: string;
  genres: Genre[];
  director_name?: string | null;
  release_date: string;
  duration_minutes: number;
  poster?: string | null;
  average_rating: string;
  total_reviews: number;
  total_clicks: number;
  popularity_score: number;
  status: string;
  is_featured: boolean;
  moods: string[];
}

export interface ApiCast {
  id: number;
  name: string;
  known_for?: string | null;
  profile_image?: string | null;
}

export interface ApiTrailer {
  id: number;
  title?: string | null;
  youtube_url: string;
  youtube_video_id?: string | null;
  embed_url?: string | null;
  trailer_type: string;
  is_official: boolean;
}

export interface ApiStreamingLink {
  id: number;
  platform_name: string;
  youtube_url?: string | null;
  external_url?: string | null;
  embed_url?: string | null;
  is_free: boolean;
}

export interface ApiMovieDetail extends ApiMovie {
  title_nepali?: string | null;
  title_english?: string | null;
  short_description?: string | null;
  description: string;
  story_summary?: string | null;
  release_year?: number | null;
  cover_image?: string | null;
  cast: ApiCast[];
  director?: { id: number; name: string } | null;
  trailers: ApiTrailer[];
  streaming_links: ApiStreamingLink[];
  total_views: number;
  total_favorites: number;
}

export type MovieClickSource =
  | "homepage" | "search" | "recommendation" | "genre_page" | "ad" | "unknown";

export interface Hall {
  id: number;
  owner: number;
  owner_name?: string;
  name: string;
  description?: string | null;
  phone: string;
  email?: string | null;
  address: string;
  city: string;
  district: string;
  province: string;
  latitude: string;
  longitude: string;
  google_place_id?: string | null;
  opening_time?: string | null;
  closing_time?: string | null;
  total_screens: number;
  cover_image?: string | null;
  is_verified: boolean;
  is_active: boolean;
  created_at: string;
  screens?: HallScreen[];
  distance_km?: number | null;
}

export interface HallScreen {
  id: number;
  hall: number;
  hall_name?: string;
  name: string;
  capacity: number;
  screen_type: "2D" | "3D" | "DOLBY" | "IMAX" | "VIP";
}

export interface Showtime {
  id: number;
  hall: number;
  screen: number;
  movie: number;
  hall_name?: string;
  screen_name?: string;
  movie_name?: string;
  movie_poster?: string | null;
  show_date: string;
  start_time: string;
  end_time: string;
  ticket_price: string;
  available_seats: number;
  is_active: boolean;
}

export type HallerApplicationStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "SUSPENDED"
  | "NEED_MORE_INFO";

export type HallerDocumentType =
  | "PAN_CARD"
  | "REGISTRATION"
  | "CITIZENSHIP"
  | "HALL_PHOTO"
  | "OTHER";

export interface HallerDocument {
  id: number;
  doc_type: HallerDocumentType;
  file: string;
  description?: string | null;
  uploaded_at: string;
}

export interface HallerProfile {
  id: number;
  business_name?: string | null;
  business_address?: string | null;
  pan_number?: string | null;
  registration_number?: string | null;
  contact_phone?: string | null;
  contact_email?: string | null;
  website?: string | null;
  application_status: HallerApplicationStatus;
  admin_note?: string | null;
  reviewed_at?: string | null;
  submitted_at: string;
  updated_at: string;
  documents: HallerDocument[];
}

export interface HallerProfilePayload {
  business_name?: string;
  business_address?: string;
  pan_number?: string;
  registration_number?: string;
  contact_phone?: string;
  contact_email?: string;
  website?: string;
}

export interface HallOwnerDashboard {
  application_status: HallerApplicationStatus;
  verification_status: string;
  total_halls: number;
  approved_halls: number;
  pending_halls: number;
  rejected_halls: number;
  total_rooms: number;
  today_shows: number;
  upcoming_shows: number;
  now_showing_movies: number;
  cancelled_shows: number;
  latest_admin_note: string;
  profile_completion_percentage: number;
  shows_by_hall: Array<{ id: number; name: string; show_count: number }>;
}

export interface MovieCreatePayload {
  name: string;
  description: string;
  language: string;
  release_date: string;
  duration_minutes: number;
  status: string;
  is_featured: boolean;
  is_active: boolean;
  moods: string[];
  genre_ids: number[];
}

export interface FavoriteItem {
  id: number;
  movie: number;
  movie_detail: ApiMovie;
  created_at: string;
}

export type PlaylistStatus = "TO_WATCH" | "WATCHING" | "WATCHED" | "ON_HOLD" | "DROPPED";

export interface WatchlistItem {
  id: number;
  movie: number;
  movie_detail: ApiMovie;
  status: PlaylistStatus;
  status_label: string;
  progress_percent: number;
  planned_watch_at?: string | null;
  notes: string;
  watched: boolean;
  watched_at?: string | null;
  created_at: string;
}

export interface WatchlistPayload {
  movie: number;
  status?: PlaylistStatus;
  progress_percent?: number;
  planned_watch_at?: string | null;
  notes?: string;
}

export interface RecommendationItem {
  movie: ApiMovie;
  score: number;
  raw_score?: number;
  reason: string;
  components?: Record<string, number>;
}

export interface RecommendationResponse {
  type: "HYBRID" | "POPULAR_FALLBACK" | "ONBOARDING_REQUIRED";
  message?: string;
  results?: RecommendationItem[] | ApiMovie[];
}

export interface ApiAdvertisement {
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
  haller_owner?: number | null;
  total_impressions: number;
  total_clicks: number;
  ctr: number;
  is_active: boolean;
  created_at: string;
}

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

const hallerClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

const getAuthStorage = (): Storage | null => {
  if (typeof window === "undefined") return null;
  try {
    // localStorage (not sessionStorage) so a session survives closing the tab —
    // matches how the admin auth client already persists its tokens.
    return window.localStorage;
  } catch {
    return null;
  }
};

const decodeJwtExpiresAt = (token: string): number | null => {
  try {
    const payload = token.split(".")[1];
    if (!payload || typeof window === "undefined") return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
    const decoded = JSON.parse(window.atob(padded)) as { exp?: number };
    return decoded.exp ? decoded.exp * 1000 : null;
  } catch {
    return null;
  }
};

const isExpired = (expiresAt: number | null): boolean => {
  return expiresAt !== null && expiresAt <= Date.now() + TOKEN_EXPIRY_SKEW_MS;
};

const getStoredExpiry = (key: string, token?: string | null): number | null => {
  const storage = getAuthStorage();
  const raw = storage?.getItem(key);
  const parsed = raw ? Number(raw) : Number.NaN;
  if (Number.isFinite(parsed)) return parsed;
  return token ? decodeJwtExpiresAt(token) : null;
};

const setTokenExpiry = (storage: Storage, key: string, token: string) => {
  const expiresAt = decodeJwtExpiresAt(token);
  if (expiresAt) {
    storage.setItem(key, String(expiresAt));
  } else {
    storage.removeItem(key);
  }
};

export const clearStoredAuth = () => {
  const storage = getAuthStorage();
  Object.values(AUTH_STORAGE_KEYS).forEach((key) => storage?.removeItem(key));
};

const storeAuth = (access: string, refresh: string, user: AuthUserResponse) => {
  const storage = getAuthStorage();
  if (!storage) return;

  storage.setItem(AUTH_STORAGE_KEYS.access, access);
  storage.setItem(AUTH_STORAGE_KEYS.refresh, refresh);
  storage.setItem(AUTH_STORAGE_KEYS.user, JSON.stringify(user));
  setTokenExpiry(storage, AUTH_STORAGE_KEYS.accessExpiresAt, access);
  setTokenExpiry(storage, AUTH_STORAGE_KEYS.refreshExpiresAt, refresh);
};

const updateStoredTokens = (access: string, refresh?: string) => {
  const storage = getAuthStorage();
  if (!storage) return;

  storage.setItem(AUTH_STORAGE_KEYS.access, access);
  setTokenExpiry(storage, AUTH_STORAGE_KEYS.accessExpiresAt, access);

  if (refresh) {
    storage.setItem(AUTH_STORAGE_KEYS.refresh, refresh);
    setTokenExpiry(storage, AUTH_STORAGE_KEYS.refreshExpiresAt, refresh);
  }
};

export const updateStoredAuthUser = (user: AuthUserResponse) => {
  const storage = getAuthStorage();
  if (!storage) return;
  storage.setItem(AUTH_STORAGE_KEYS.user, JSON.stringify(user));
};

const getStoredRefreshToken = (): string | null => {
  const storage = getAuthStorage();
  const token = storage?.getItem(AUTH_STORAGE_KEYS.refresh);
  if (!token) return null;

  if (isExpired(getStoredExpiry(AUTH_STORAGE_KEYS.refreshExpiresAt, token))) {
    clearStoredAuth();
    return null;
  }
  return token;
};

const getStoredAccessToken = (): string | null => {
  const storage = getAuthStorage();
  if (!getStoredRefreshToken()) return null;

  const token = storage?.getItem(AUTH_STORAGE_KEYS.access);
  if (!token) return null;

  if (isExpired(getStoredExpiry(AUTH_STORAGE_KEYS.accessExpiresAt, token))) {
    storage?.removeItem(AUTH_STORAGE_KEYS.access);
    storage?.removeItem(AUTH_STORAGE_KEYS.accessExpiresAt);
    return null;
  }
  return token;
};

export const getStoredAuthUser = (): AuthUserResponse | null => {
  const storage = getAuthStorage();
  if (!getStoredRefreshToken()) return null;

  const rawUser = storage?.getItem(AUTH_STORAGE_KEYS.user);
  if (!rawUser) {
    clearStoredAuth();
    return null;
  }

  try {
    return JSON.parse(rawUser) as AuthUserResponse;
  } catch {
    clearStoredAuth();
    return null;
  }
};

export const hasStoredAuthSession = (): boolean => getStoredAuthUser() !== null;

const getStoredHallerExpiry = (key: string): number | null => {
  const storage = getAuthStorage();
  const raw = storage?.getItem(key);
  const parsed = raw ? Number(raw) : Number.NaN;
  return Number.isFinite(parsed) ? parsed : null;
};

const setHallerExpiry = (storage: Storage, key: string, value?: string) => {
  if (!value) {
    storage.removeItem(key);
    return;
  }
  const expiresAt = Date.parse(value);
  if (Number.isFinite(expiresAt)) {
    storage.setItem(key, String(expiresAt));
  } else {
    storage.removeItem(key);
  }
};

export const clearStoredHallerAuth = () => {
  const storage = getAuthStorage();
  Object.values(HALLER_STORAGE_KEYS).forEach((key) => storage?.removeItem(key));
};

const storeHallerAuth = (response: HallerLoginResponse) => {
  const storage = getAuthStorage();
  if (!storage) return;
  storage.setItem(HALLER_STORAGE_KEYS.access, response.access);
  storage.setItem(HALLER_STORAGE_KEYS.refresh, response.refresh);
  storage.setItem(HALLER_STORAGE_KEYS.account, JSON.stringify(response.haller));
  setHallerExpiry(storage, HALLER_STORAGE_KEYS.accessExpiresAt, response.access_expires_at);
  setHallerExpiry(storage, HALLER_STORAGE_KEYS.refreshExpiresAt, response.refresh_expires_at);
};

export const updateStoredHallerAccount = (haller: HallerAccountResponse) => {
  const storage = getAuthStorage();
  if (!storage) return;
  storage.setItem(HALLER_STORAGE_KEYS.account, JSON.stringify(haller));
};

const getStoredHallerRefreshToken = (): string | null => {
  const storage = getAuthStorage();
  const token = storage?.getItem(HALLER_STORAGE_KEYS.refresh);
  if (!token) return null;
  if (isExpired(getStoredHallerExpiry(HALLER_STORAGE_KEYS.refreshExpiresAt))) {
    clearStoredHallerAuth();
    return null;
  }
  return token;
};

const getStoredHallerAccessToken = (): string | null => {
  const storage = getAuthStorage();
  if (!getStoredHallerRefreshToken()) return null;
  const token = storage?.getItem(HALLER_STORAGE_KEYS.access);
  if (!token) return null;
  if (isExpired(getStoredHallerExpiry(HALLER_STORAGE_KEYS.accessExpiresAt))) {
    storage?.removeItem(HALLER_STORAGE_KEYS.access);
    storage?.removeItem(HALLER_STORAGE_KEYS.accessExpiresAt);
    return null;
  }
  return token;
};

export const getStoredHallerAccount = (): HallerAccountResponse | null => {
  const storage = getAuthStorage();
  if (!getStoredHallerRefreshToken()) return null;
  const raw = storage?.getItem(HALLER_STORAGE_KEYS.account);
  if (!raw) {
    clearStoredHallerAuth();
    return null;
  }
  try {
    return JSON.parse(raw) as HallerAccountResponse;
  } catch {
    clearStoredHallerAuth();
    return null;
  }
};

export const getApiErrorLogs = (): ApiErrorLog[] => {
  try {
    return JSON.parse(localStorage.getItem(API_ERROR_LOG_KEY) || "[]");
  } catch {
    return [];
  }
};

export const clearApiErrorLogs = () => {
  localStorage.removeItem(API_ERROR_LOG_KEY);
  window.dispatchEvent(new Event(API_ERROR_LOG_EVENT));
};

export const mediaUrl = (value?: string | null): string | undefined => {
  if (!value) return undefined;
  if (value.startsWith("http")) return value;
  return `${API_ORIGIN}${value.startsWith("/") ? value : `/${value}`}`;
};

const describeData = (data: unknown): string | undefined => {
  if (!data) return undefined;
  if (typeof data === "string") {
    const trimmed = data.trim();
    if (trimmed.startsWith("<!DOCTYPE") || trimmed.startsWith("<html") || /<body[\s>]/i.test(trimmed)) {
      const title = trimmed.match(/<title[^>]*>(.*?)<\/title>/is)?.[1];
      const heading = trimmed.match(/<h1[^>]*>(.*?)<\/h1>/is)?.[1];
      const clean = (title || heading || "Server returned an HTML error page")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return clean;
    }
    return trimmed.length > 240 ? `${trimmed.slice(0, 240)}...` : trimmed;
  }
  if (typeof data !== "object") return String(data);

  const entries = Object.entries(data as Record<string, unknown>);
  const parts = entries.slice(0, 4).map(([key, value]) => {
    const rawText = Array.isArray(value) ? value.join(", ") : String(value);
    const text = describeData(rawText) || rawText;
    return `${key}: ${text}`;
  });
  return parts.join(" | ");
};

export const extractApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const contentType = String(error.response?.headers?.["content-type"] || "");
    if (contentType.includes("text/html")) {
      const described = describeData(error.response?.data);
      return described
        ? `${described}. Check the API URL and backend server.`
        : "Server returned an HTML page instead of JSON. Check the API URL and backend server.";
    }

    const data = error.response?.data as Record<string, unknown> | undefined;
    if (data?.detail && typeof data.detail === "object") {
      const detail = data.detail as Record<string, unknown>;
      if (detail.detail) return String(detail.detail);
      if (detail.code) return String(detail.code);
      return describeData(detail) || "API request failed.";
    }
    if (data?.detail) return String(data.detail);
    if (data?.error) return String(data.error);
    if (data?.message) return String(data.message);
    const described = describeData(data);
    if (described) return described;
    if (error.code === "ECONNABORTED") return "API request timed out.";
    return error.message || "API request failed.";
  }

  if (error instanceof Error) return error.message;
  return "Something went wrong.";
};

const logApiError = (error: AxiosError) => {
  const config = error.config as RequestConfigWithMetadata | undefined;
  const startedAt = config?.metadata?.startedAt;
  const durationMs = startedAt ? Date.now() - startedAt : undefined;
  const method = (config?.method || "GET").toUpperCase();
  const rawUrl = config?.url || "unknown";
  const url = rawUrl.startsWith("http") ? rawUrl : `${API_BASE_URL}${rawUrl}`;
  const entry: ApiErrorLog = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: new Date().toISOString(),
    method,
    url,
    status: error.response?.status,
    durationMs,
    message: extractApiErrorMessage(error),
    details: describeData(error.response?.data),
  };

  const logs = [entry, ...getApiErrorLogs()].slice(0, 15);
  localStorage.setItem(API_ERROR_LOG_KEY, JSON.stringify(logs));
  window.dispatchEvent(new Event(API_ERROR_LOG_EVENT));
};

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const configWithMetadata = config as RequestConfigWithMetadata;
    configWithMetadata.metadata = { startedAt: Date.now() };

    const token = getStoredAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return configWithMetadata;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RequestConfigWithMetadata | undefined;
    const requestUrl = originalRequest?.url || "";
    const isAuthFlowRequest = [
      "/auth/login/",
      "/auth/register/",
      "/auth/email-otp/",
      "/auth/password-reset/",
    ].some((path) => requestUrl.includes(path));

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !requestUrl.includes("/auth/token/refresh/") &&
      !isAuthFlowRequest
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = getStoredRefreshToken();
        if (!refreshToken) {
          clearStoredAuth();
          window.location.href = "/login";
          return Promise.reject(error);
        }

        const refreshResponse = await axios.post<{ access: string; refresh?: string }>(
          `${API_BASE_URL}/auth/token/refresh/`,
          {
            refresh: refreshToken,
          },
        );

        const newAccessToken = refreshResponse.data.access;
        updateStoredTokens(newAccessToken, refreshResponse.data.refresh);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        clearStoredAuth();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    logApiError(error);
    return Promise.reject(error);
  },
);

hallerClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getStoredHallerAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const redirectToHallerLogin = () => {
  clearStoredHallerAuth();
  if (typeof window !== "undefined" && !window.location.pathname.includes("/haller/login")) {
    window.location.href = "/haller/login";
  }
};

hallerClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RequestConfigWithMetadata | undefined;
    const requestUrl = originalRequest?.url || "";
    const isHallerAuthFlowRequest = [
      "/haller/auth/login/",
      "/haller/auth/register/",
      "/haller/auth/email-otp/",
      "/haller/auth/password-reset/",
    ].some((path) => requestUrl.includes(path));

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !requestUrl.includes("/haller/auth/token/refresh/") &&
      !isHallerAuthFlowRequest
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = getStoredHallerRefreshToken();
        if (!refreshToken) {
          redirectToHallerLogin();
          return Promise.reject(error);
        }

        const refreshResponse = await axios.post<HallerLoginResponse>(
          `${API_BASE_URL}/haller/auth/token/refresh/`,
          { refresh: refreshToken },
        );
        storeHallerAuth(refreshResponse.data);
        originalRequest.headers.Authorization = `Bearer ${refreshResponse.data.access}`;
        return hallerClient(originalRequest);
      } catch (refreshError) {
        redirectToHallerLogin();
        return Promise.reject(refreshError);
      }
    }

    logApiError(error);
    return Promise.reject(error);
  },
);

export const authAPI = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>("/auth/login/", {
      email,
      password,
    });
    storeAuth(response.data.access, response.data.refresh, response.data.user);
    return response.data;
  },

  register: async (payload: RegisterPayload): Promise<RegisterResponse> => {
    const response = await apiClient.post<RegisterResponse>("/auth/register/", payload);
    return response.data;
  },

  sendEmailOtp: async (email: string): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>("/auth/email-otp/send/", { email });
    return response.data;
  },

  verifyEmailOtp: async (email: string, otp: string): Promise<VerifyEmailOtpResponse> => {
    const response = await apiClient.post<VerifyEmailOtpResponse>("/auth/email-otp/verify/", {
      email,
      otp,
    });
    if (response.data.access && response.data.refresh) {
      storeAuth(response.data.access, response.data.refresh, response.data.user);
    }
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<{ access: string; refresh?: string }> => {
    const response = await apiClient.post<{ access: string; refresh?: string }>("/auth/token/refresh/", {
      refresh: refreshToken,
    });
    updateStoredTokens(response.data.access, response.data.refresh);
    return response.data;
  },

  getProfile: async (): Promise<AuthUserResponse> => {
    const response = await apiClient.get<AuthUserResponse>("/auth/me/");
    return response.data;
  },

  updateProfile: async (payload: Partial<UserProfileDetails>): Promise<UserProfileDetails> => {
    const response = await apiClient.patch<UserProfileDetails>("/profile/me/", payload);
    return response.data;
  },

  updateAccount: async (payload: FormData): Promise<AuthUserResponse> => {
    const response = await apiClient.patch<AuthUserResponse>("/auth/me/", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    updateStoredAuthUser(response.data);
    return response.data;
  },

  requestPasswordReset: async (email: string): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>("/auth/password-reset/", { email });
    return response.data;
  },

  confirmPasswordReset: async (
    uid: string,
    token: string,
    newPassword: string,
    passwordConfirm: string,
  ): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>("/auth/password-reset/confirm/", {
      uid,
      token,
      new_password: newPassword,
      password_confirm: passwordConfirm,
    });
    return response.data;
  },

  logout: async (): Promise<void> => {
    const refresh = getStoredRefreshToken();
    try {
      if (refresh) {
        await apiClient.post("/auth/logout/", { refresh });
      }
    } finally {
      clearStoredAuth();
    }
  },
};

export const hallerAuthAPI = {
  register: async (payload: HallerRegisterPayload): Promise<HallerRegisterResponse> => {
    const response = await hallerClient.post<HallerRegisterResponse>("/haller/auth/register/", payload);
    return response.data;
  },

  login: async (email: string, password: string): Promise<HallerLoginResponse> => {
    const response = await hallerClient.post<HallerLoginResponse>("/haller/auth/login/", { email, password });
    storeHallerAuth(response.data);
    return response.data;
  },

  sendEmailOtp: async (email: string): Promise<{ message: string }> => {
    const response = await hallerClient.post<{ message: string }>("/haller/auth/email-otp/send/", { email });
    return response.data;
  },

  verifyEmailOtp: async (email: string, otp: string): Promise<HallerVerifyEmailOtpResponse> => {
    const response = await hallerClient.post<HallerVerifyEmailOtpResponse>(
      "/haller/auth/email-otp/verify/",
      { email, otp },
    );
    storeHallerAuth(response.data);
    return response.data;
  },

  me: async (): Promise<HallerAccountResponse> => {
    const response = await hallerClient.get<HallerAccountResponse>("/haller/auth/me/");
    updateStoredHallerAccount(response.data);
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<HallerLoginResponse> => {
    const response = await hallerClient.post<HallerLoginResponse>("/haller/auth/token/refresh/", {
      refresh: refreshToken,
    });
    storeHallerAuth(response.data);
    return response.data;
  },

  requestPasswordReset: async (email: string): Promise<{ message: string }> => {
    const response = await hallerClient.post<{ message: string }>("/haller/auth/password-reset/", { email });
    return response.data;
  },

  confirmPasswordReset: async (
    email: string,
    otp: string,
    newPassword: string,
    passwordConfirm: string,
  ): Promise<{ message: string }> => {
    const response = await hallerClient.post<{ message: string }>("/haller/auth/password-reset/confirm/", {
      email,
      otp,
      new_password: newPassword,
      password_confirm: passwordConfirm,
    });
    return response.data;
  },

  logout: async (): Promise<void> => {
    const refresh = getStoredHallerRefreshToken();
    try {
      await hallerClient.post("/haller/auth/logout/", refresh ? { refresh } : {});
    } finally {
      clearStoredHallerAuth();
    }
  },
};

export const preferencesAPI = {
  getMine: async (): Promise<UserPreference> => {
    const response = await apiClient.get<UserPreference>("/preferences/me/");
    return response.data;
  },

  updateMine: async (payload: UserPreferencePayload): Promise<UserPreference> => {
    const response = await apiClient.patch<UserPreference>("/preferences/me/", payload);
    return response.data;
  },
};

const unwrapResults = <T>(data: PaginatedResponse<T> | T[]): T[] => {
  return Array.isArray(data) ? data : data.results;
};

export const advertisementsAPI = {
  list: async (params?: Record<string, string>): Promise<ApiAdvertisement[]> => {
    const response = await apiClient.get<PaginatedResponse<ApiAdvertisement> | ApiAdvertisement[]>(
      "/advertisements/",
      { params },
    );
    return unwrapResults(response.data);
  },

  impression: async (id: number): Promise<void> => {
    await apiClient.post(`/advertisements/${id}/impression/`);
  },

  click: async (id: number): Promise<void> => {
    await apiClient.post(`/advertisements/${id}/click/`);
  },
};

export const catalogAPI = {
  genres: async (): Promise<Genre[]> => {
    const response = await apiClient.get<PaginatedResponse<Genre> | Genre[]>("/genres/");
    return unwrapResults(response.data);
  },

  createGenre: async (payload: Pick<Genre, "name" | "description" | "icon">): Promise<Genre> => {
    const response = await apiClient.post<Genre>("/genres/", payload);
    return response.data;
  },

  movies: async (params?: Record<string, string>): Promise<ApiMovie[]> => {
    const response = await apiClient.get<PaginatedResponse<ApiMovie> | ApiMovie[]>("/movies/", {
      params,
    });
    return unwrapResults(response.data);
  },

  movie: async (id: number | string): Promise<ApiMovieDetail> => {
    const response = await apiClient.get<ApiMovieDetail>(`/movies/${id}/`);
    return response.data;
  },

  movieShowtimes: async (id: number | string): Promise<Showtime[]> => {
    const response = await apiClient.get<Showtime[]>(`/movies/${id}/showtimes/`);
    return response.data;
  },

  recordMovieClick: async (id: number | string, source: MovieClickSource = "unknown"): Promise<void> => {
    try {
      await apiClient.post(`/movies/${id}/click/`, { source });
    } catch {
      // Click tracking is best-effort; never block the UI.
    }
  },

  createMovie: async (payload: MovieCreatePayload): Promise<ApiMovie> => {
    const response = await apiClient.post<ApiMovie>("/movies/", payload);
    return response.data;
  },
};

export const interactionsAPI = {
  recordGenreClick: async (genreId: number | string): Promise<void> => {
    try {
      await apiClient.post("/interactions/genre-click/", { genre_id: genreId });
    } catch {
      // Click tracking is best-effort; never block the UI.
    }
  },
};

export const searchAPI = {
  movies: async (q: string): Promise<ApiMovie[]> => {
    const response = await apiClient.get<PaginatedResponse<ApiMovie> | ApiMovie[]>(
      "/search/movies/",
      { params: { q } },
    );
    return unwrapResults(response.data);
  },

  halls: async (q: string): Promise<Hall[]> => {
    const response = await apiClient.get<PaginatedResponse<Hall> | Hall[]>("/search/halls/", {
      params: { q },
    });
    return unwrapResults(response.data);
  },
};

export interface ReverseGeocodeResult {
  formatted_address: string;
  place_id: string;
  components: Array<{ long_name: string; short_name: string; types: string[] }>;
}

export interface NearbyCinema {
  name: string;
  place_id: string;
  latitude: number;
  longitude: number;
  vicinity?: string;
  rating?: number;
}

/** Parsed Nepali location parts pulled from a Google reverse-geocode result. */
export interface ResolvedLocation {
  city: string;
  district: string;
  province: string;
  formatted_address: string;
}

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  formatted_address: string;
  place_id: string;
}

/** A single place suggestion for the location-search dropdown. */
export interface PlaceSuggestion {
  place_id: string;
  name: string;
  formatted_address: string;
  latitude: number;
  longitude: number;
}

export const mapsAPI = {
  geocode: async (address: string): Promise<GeocodeResult> => {
    const response = await apiClient.get<GeocodeResult>("/maps/geocode/", {
      params: { address },
    });
    return response.data;
  },

  reverseGeocode: async (lat: number, lng: number): Promise<ReverseGeocodeResult> => {
    const response = await apiClient.get<ReverseGeocodeResult>("/maps/reverse-geocode/", {
      params: { lat: String(lat), lng: String(lng) },
    });
    return response.data;
  },

  /** Reverse-geocode then extract city / district / province for hall forms. */
  resolveLocation: async (lat: number, lng: number): Promise<ResolvedLocation> => {
    const data = await mapsAPI.reverseGeocode(lat, lng);
    const pick = (type: string) =>
      data.components.find((c) => c.types.includes(type))?.long_name ?? "";
    return {
      city: pick("locality") || pick("sublocality") || pick("administrative_area_level_2"),
      district: pick("administrative_area_level_2") || pick("administrative_area_level_3"),
      province: pick("administrative_area_level_1"),
      formatted_address: data.formatted_address,
    };
  },

  /** Free-text place search for the location dropdown (Google Places text search). */
  searchPlaces: async (query: string): Promise<PlaceSuggestion[]> => {
    const q = query.trim();
    if (!q) return [];
    const response = await apiClient.get<PlaceSuggestion[]>("/maps/places/", {
      params: { q },
    });
    return Array.isArray(response.data) ? response.data : [];
  },

  nearbyHalls: async (lat: number, lng: number, radius = 5000): Promise<NearbyCinema[]> => {
    const response = await apiClient.get<NearbyCinema[]>("/maps/nearby-halls/", {
      params: { lat: String(lat), lng: String(lng), radius: String(radius) },
    });
    return response.data;
  },

  saveUserLocation: async (latitude: number, longitude: number): Promise<{ message: string; city: string }> => {
    const response = await apiClient.post<{ message: string; city: string }>(
      "/maps/save-user-location/",
      { latitude, longitude },
    );
    return response.data;
  },
};

export const hallsAPI = {
  list: async (params?: Record<string, string>): Promise<Hall[]> => {
    const response = await apiClient.get<PaginatedResponse<Hall> | Hall[]>("/halls/", { params });
    return unwrapResults(response.data);
  },

  showtimesForMovie: async (movieId: number | string): Promise<Showtime[]> => {
    const response = await apiClient.get<PaginatedResponse<Showtime> | Showtime[]>("/showtimes/", {
      params: { movie: String(movieId) },
    });
    return unwrapResults(response.data);
  },
};

export const libraryAPI = {
  favorites: async (): Promise<FavoriteItem[]> => {
    const response = await apiClient.get<PaginatedResponse<FavoriteItem> | FavoriteItem[]>("/favorites/");
    return unwrapResults(response.data);
  },

  addFavorite: async (movie: number): Promise<FavoriteItem> => {
    const response = await apiClient.post<FavoriteItem>("/favorites/", { movie });
    return response.data;
  },

  removeFavorite: async (movie: number): Promise<void> => {
    await apiClient.delete(`/favorites/${movie}/`);
  },

  watchlist: async (): Promise<WatchlistItem[]> => {
    const response = await apiClient.get<PaginatedResponse<WatchlistItem> | WatchlistItem[]>("/watchlist/");
    return unwrapResults(response.data);
  },

  addWatchlist: async (payload: WatchlistPayload): Promise<WatchlistItem> => {
    const response = await apiClient.post<WatchlistItem>("/watchlist/", payload);
    return response.data;
  },

  updateWatchlist: async (id: number, payload: Partial<WatchlistPayload>): Promise<WatchlistItem> => {
    const response = await apiClient.patch<WatchlistItem>(`/watchlist/${id}/`, payload);
    return response.data;
  },

  removeWatchlist: async (id: number): Promise<void> => {
    await apiClient.delete(`/watchlist/${id}/`);
  },
};

export interface ReviewItem {
  id: number;
  movie: number;
  user: number;
  user_name?: string;
  title?: string | null;
  comment?: string | null;
  rating: number;
  is_approved: boolean;
  created_at: string;
}

export const reviewsAPI = {
  forMovie: async (movieId: number | string): Promise<ReviewItem[]> => {
    const response = await apiClient.get<PaginatedResponse<ReviewItem> | ReviewItem[]>("/reviews/", {
      params: { movie: String(movieId) },
    });
    return unwrapResults(response.data);
  },

  create: async (payload: { movie: number; rating: number; title?: string; comment?: string }): Promise<ReviewItem> => {
    const response = await apiClient.post<ReviewItem>("/reviews/", payload);
    return response.data;
  },

  update: async (id: number, payload: { rating: number; title?: string; comment?: string }): Promise<ReviewItem> => {
    const response = await apiClient.patch<ReviewItem>(`/reviews/${id}/`, payload);
    return response.data;
  },
};

export const recommendationsAPI = {
  home: async (refresh = false): Promise<RecommendationResponse> => {
    const response = await apiClient.get<RecommendationResponse>("/recommendations/", {
      params: refresh ? { refresh: "1" } : undefined,
    });
    return response.data;
  },

  byMood: async (mood: string): Promise<ApiMovie[]> => {
    const response = await apiClient.get<PaginatedResponse<ApiMovie> | ApiMovie[]>("/recommendations/by-mood/", {
      params: { mood },
    });
    return unwrapResults(response.data);
  },

  recalculate: async (): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>("/recommendations/recalculate/");
    return response.data;
  },
};

/** Hall create/update payload. `cover_image` may be a freshly chosen File. */
export type HallWritePayload = Omit<Partial<Hall>, "cover_image"> & {
  cover_image?: File | string | null;
};

/**
 * Build the request body for a hall write. When a new cover image File is
 * present we must send multipart/form-data; otherwise plain JSON is simpler and
 * avoids coercing every field to a string.
 */
function buildHallRequest(payload: HallWritePayload): {
  body: HallWritePayload | FormData;
  config?: { headers: Record<string, string> };
} {
  const hasFile = payload.cover_image instanceof File;
  if (!hasFile) {
    // Drop cover_image entirely if it isn't a new File (string URL / null) so we
    // never overwrite the stored image with its own URL.
    const { cover_image, ...rest } = payload;
    void cover_image;
    return { body: rest };
  }
  const form = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (value instanceof File) {
      form.append(key, value);
    } else {
      form.append(key, String(value));
    }
  });
  return { body: form, config: { headers: { "Content-Type": "multipart/form-data" } } };
}

export const hallerAPI = {
  dashboard: async (): Promise<HallOwnerDashboard> => {
    const response = await hallerClient.get<HallOwnerDashboard>("/hall-owner/dashboard/");
    return response.data;
  },

  profile: async (): Promise<HallerProfile> => {
    const response = await hallerClient.get<HallerProfile>("/hall-owner/profile/");
    return response.data;
  },

  updateProfile: async (payload: HallerProfilePayload): Promise<HallerProfile> => {
    const response = await hallerClient.patch<HallerProfile>("/hall-owner/profile/", payload);
    return response.data;
  },

  documents: async (): Promise<HallerDocument[]> => {
    const response = await hallerClient.get<PaginatedResponse<HallerDocument> | HallerDocument[]>(
      "/hall-owner/documents/",
    );
    return unwrapResults(response.data);
  },

  uploadDocument: async (payload: { doc_type: HallerDocumentType; file: File; description?: string }): Promise<HallerDocument> => {
    const form = new FormData();
    form.append("doc_type", payload.doc_type);
    form.append("file", payload.file);
    if (payload.description) form.append("description", payload.description);
    const response = await hallerClient.post<HallerDocument>("/hall-owner/documents/", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  deleteDocument: async (id: number): Promise<void> => {
    await hallerClient.delete(`/hall-owner/documents/${id}/`);
  },

  halls: async (): Promise<Hall[]> => {
    const response = await hallerClient.get<PaginatedResponse<Hall> | Hall[]>("/hall-owner/my-halls/");
    return unwrapResults(response.data);
  },

  createHall: async (payload: HallWritePayload): Promise<Hall> => {
    const { body, config } = buildHallRequest(payload);
    const response = await hallerClient.post<Hall>("/hall-owner/my-halls/", body, config);
    return response.data;
  },

  updateHall: async (id: number, payload: HallWritePayload): Promise<Hall> => {
    const { body, config } = buildHallRequest(payload);
    const response = await hallerClient.patch<Hall>(`/hall-owner/my-halls/${id}/`, body, config);
    return response.data;
  },

  deleteHall: async (id: number): Promise<void> => {
    await hallerClient.delete(`/hall-owner/my-halls/${id}/`);
  },

  screens: async (): Promise<HallScreen[]> => {
    const response = await hallerClient.get<PaginatedResponse<HallScreen> | HallScreen[]>("/hall-owner/screens/");
    return unwrapResults(response.data);
  },

  createScreen: async (payload: Partial<HallScreen>): Promise<HallScreen> => {
    const response = await hallerClient.post<HallScreen>("/hall-owner/screens/", payload);
    return response.data;
  },

  deleteScreen: async (id: number): Promise<void> => {
    await hallerClient.delete(`/hall-owner/screens/${id}/`);
  },

  showtimes: async (): Promise<Showtime[]> => {
    const response = await hallerClient.get<PaginatedResponse<Showtime> | Showtime[]>("/hall-owner/showtimes/");
    return unwrapResults(response.data);
  },

  createShowtime: async (payload: Partial<Showtime>): Promise<Showtime> => {
    const response = await hallerClient.post<Showtime>("/hall-owner/showtimes/", payload);
    return response.data;
  },

  updateShowtime: async (id: number, payload: Partial<Showtime>): Promise<Showtime> => {
    const response = await hallerClient.patch<Showtime>(`/hall-owner/showtimes/${id}/`, payload);
    return response.data;
  },

  deleteShowtime: async (id: number): Promise<void> => {
    await hallerClient.delete(`/hall-owner/showtimes/${id}/`);
  },
};

export const hallerAdvertisementsAPI = {
  list: async (): Promise<ApiAdvertisement[]> => {
    const response = await hallerClient.get<PaginatedResponse<ApiAdvertisement> | ApiAdvertisement[]>(
      "/hall-owner/advertisements/",
    );
    return unwrapResults(response.data);
  },

  create: async (data: FormData): Promise<ApiAdvertisement> => {
    const response = await hallerClient.post<ApiAdvertisement>("/hall-owner/advertisements/", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  update: async (id: number, data: FormData): Promise<ApiAdvertisement> => {
    const response = await hallerClient.patch<ApiAdvertisement>(`/hall-owner/advertisements/${id}/`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await hallerClient.delete(`/hall-owner/advertisements/${id}/`);
  },
};

export default apiClient;
