# 🎬 Frontend Integration Guide - React + API

**Date**: April 29, 2026  
**Purpose**: Connect the Nepali Cinema React frontend to the Django REST API  
**Tech Stack**: React, Vite, TypeScript, Axios, React Router  

---

## 📋 Table of Contents

1. [API Configuration](#api-configuration)
2. [Authentication Flow](#authentication-flow)
3. [API Client Setup](#api-client-setup)
4. [Custom Hooks](#custom-hooks)
5. [Component Integration](#component-integration)
6. [Error Handling](#error-handling)
7. [State Management](#state-management)
8. [Testing](#testing)

---

## 🔧 API Configuration

### Step 1: Create API Configuration File

```typescript
// src/config/api.ts

const API_CONFIG = {
  development: {
    baseURL: 'http://localhost:8000/api',
    timeout: 10000,
  },
  production: {
    baseURL: 'https://api.yourdomain.com',
    timeout: 10000,
  },
};

export const API_BASE_URL = API_CONFIG[process.env.NODE_ENV as keyof typeof API_CONFIG].baseURL;
export const API_TIMEOUT = API_CONFIG[process.env.NODE_ENV as keyof typeof API_CONFIG].timeout;
```

### Step 2: Environment Variables

```bash
# .env.development
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Nepali Cinema

# .env.production
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=Nepali Cinema
```

### Step 3: Update Vite Config

```typescript
// vite.config.ts

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
})
```

---

## 🔐 Authentication Flow

### Step 1: Create Auth Context

```typescript
// src/contexts/AuthContext.tsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: number;
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string, passwordConfirm: string) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(
    localStorage.getItem('access_token')
  );

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
  });

  // Add token to requests
  api.interceptors.request.use((config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  });

  // Handle token refresh on 401
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          await refreshToken();
          return api(originalRequest);
        } catch {
          logout();
        }
      }
      return Promise.reject(error);
    }
  );

  const login = async (username: string, password: string) => {
    try {
      const response = await api.post('/auth/login/', { username, password });
      const { access, refresh, user: userData } = response.data;
      
      setAccessToken(access);
      setUser(userData);
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (
    username: string,
    email: string,
    password: string,
    passwordConfirm: string
  ) => {
    try {
      const response = await api.post('/users/register/', {
        username,
        email,
        password,
        password_confirm: passwordConfirm,
      });
      
      // Auto-login after registration
      await login(username, password);
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const refreshToken = async () => {
    try {
      const refresh = localStorage.getItem('refresh_token');
      if (!refresh) throw new Error('No refresh token');
      
      const response = await api.post('/auth/refresh/', { refresh });
      const { access } = response.data;
      
      setAccessToken(access);
      localStorage.setItem('access_token', access);
    } catch (error) {
      logout();
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  };

  useEffect(() => {
    const checkAuth = async () => {
      if (accessToken) {
        try {
          const response = await api.get('/users/profile/');
          setUser(response.data);
        } catch {
          logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout, refreshToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

---

## 🔌 API Client Setup

### Create Axios Instance

```typescript
// src/services/api.ts

import axios, { AxiosInstance, AxiosError } from 'axios';

const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response interceptor
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        // Handle token expiration
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return client;
};

export const apiClient = createApiClient();
```

---

## 🪝 Custom Hooks

### Movies Hook

```typescript
// src/hooks/useMovies.ts

import { useState, useEffect } from 'react';
import { apiClient } from '@/services/api';

interface Movie {
  id: number;
  title_en: string;
  title_np: string;
  year: number;
  decade: number;
  poster: string;
  avg_rating: number;
  genres: Array<{ id: number; name: string }>;
  moods: Array<{ id: number; name: string; emoji: string }>;
}

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const fetchMovies = async (
    page: number = 1,
    search?: string,
    year?: number,
    decade?: number
  ) => {
    try {
      setLoading(true);
      setError(null);

      const params: Record<string, any> = { page };
      if (search) params.search = search;
      if (year) params.year = year;
      if (decade) params.decade = decade;

      const response = await apiClient.get<PaginatedResponse<Movie>>(
        '/movies/',
        { params }
      );

      setMovies(response.data.results);
      setTotalCount(response.data.count);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  };

  const getMovieDetail = async (id: number) => {
    try {
      setLoading(true);
      const response = await apiClient.get<Movie>(`/movies/${id}/`);
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch movie');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getRelatedMovies = async (id: number) => {
    try {
      const response = await apiClient.get<PaginatedResponse<Movie>>(
        `/movies/${id}/similar/`
      );
      return response.data.results;
    } catch (err) {
      console.error('Failed to fetch related movies:', err);
      return [];
    }
  };

  return {
    movies,
    loading,
    error,
    totalCount,
    fetchMovies,
    getMovieDetail,
    getRelatedMovies,
  };
};
```

### Recommendations Hook

```typescript
// src/hooks/useRecommendations.ts

import { useState } from 'react';
import { apiClient } from '@/services/api';

interface Movie {
  id: number;
  title_en: string;
  poster: string;
  avg_rating: number;
}

export const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  const getTrending = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/recommend/trending/');
      setRecommendations(response.data.results);
    } catch (err) {
      console.error('Failed to fetch trending:', err);
    } finally {
      setLoading(false);
    }
  };

  const getByMood = async (moodId: number) => {
    try {
      setLoading(true);
      const response = await apiClient.get('/recommend/by-mood/', {
        params: { mood: moodId },
      });
      setRecommendations(response.data.results);
    } catch (err) {
      console.error('Failed to fetch mood recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const getByDecade = async (decade: number) => {
    try {
      setLoading(true);
      const response = await apiClient.get('/recommend/by-decade/', {
        params: { decade },
      });
      setRecommendations(response.data.results);
    } catch (err) {
      console.error('Failed to fetch decade recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const getPersonalized = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/recommend/personalized/');
      setRecommendations(response.data.results);
    } catch (err) {
      console.error('Failed to fetch personalized recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    recommendations,
    loading,
    getTrending,
    getByMood,
    getByDecade,
    getPersonalized,
  };
};
```

### User Watchlist Hook

```typescript
// src/hooks/useWatchlist.ts

import { useState } from 'react';
import { apiClient } from '@/services/api';

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/users/watchlist/');
      setWatchlist(response.data);
    } catch (err) {
      console.error('Failed to fetch watchlist:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToWatchlist = async (movieId: number) => {
    try {
      const response = await apiClient.post('/users/add_to_watchlist/', {
        movie_id: movieId,
      });
      setWatchlist([...watchlist, response.data]);
      return true;
    } catch (err) {
      console.error('Failed to add to watchlist:', err);
      return false;
    }
  };

  const removeFromWatchlist = async (movieId: number) => {
    try {
      await apiClient.delete('/users/remove_from_watchlist/', {
        data: { movie_id: movieId },
      });
      setWatchlist(watchlist.filter((item) => item.movie.id !== movieId));
      return true;
    } catch (err) {
      console.error('Failed to remove from watchlist:', err);
      return false;
    }
  };

  const isInWatchlist = (movieId: number) => {
    return watchlist.some((item) => item.movie.id === movieId);
  };

  return {
    watchlist,
    loading,
    fetchWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };
};
```

---

## 🧩 Component Integration

### Movie List Component

```typescript
// src/components/MovieList.tsx

import React, { useEffect, useState } from 'react';
import { useMovies } from '@/hooks/useMovies';
import MovieCard from './MovieCard';
import Pagination from './Pagination';

const MovieList: React.FC = () => {
  const { movies, loading, error, fetchMovies } = useMovies();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMovies(page, search);
  }, [page, search]);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-red-500 py-8">Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="mb-6 px-4 py-2 border rounded"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <Pagination currentPage={page} onPageChange={setPage} />
    </div>
  );
};

export default MovieList;
```

### Movie Detail Component

```typescript
// src/components/MovieDetail.tsx

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMovies } from '@/hooks/useMovies';
import { useWatchlist } from '@/hooks/useWatchlist';

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<any>(null);
  const [relatedMovies, setRelatedMovies] = useState<any[]>([]);
  const { getMovieDetail, getRelatedMovies } = useMovies();
  const { addToWatchlist, isInWatchlist } = useWatchlist();
  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (id) {
        const detail = await getMovieDetail(parseInt(id));
        setMovie(detail);
        const related = await getRelatedMovies(parseInt(id));
        setRelatedMovies(related);
        setInWatchlist(isInWatchlist(parseInt(id)));
      }
    };

    loadData();
  }, [id]);

  const handleAddToWatchlist = async () => {
    if (movie && await addToWatchlist(movie.id)) {
      setInWatchlist(true);
    }
  };

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <img
            src={movie.poster}
            alt={movie.title_en}
            className="w-full rounded shadow-lg"
          />
        </div>

        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{movie.title_en}</h1>
          <p className="text-gray-600 mb-4">{movie.title_np}</p>

          <div className="mb-4">
            <p className="text-yellow-500">⭐ {movie.avg_rating}/10</p>
            <p className="text-gray-700">{movie.year}</p>
          </div>

          <p className="text-gray-800 mb-6">{movie.synopsis}</p>

          <div className="mb-6">
            <h3 className="font-bold mb-2">Genres:</h3>
            <div className="flex gap-2">
              {movie.genres.map((genre: any) => (
                <span key={genre.id} className="bg-gray-200 px-3 py-1 rounded">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToWatchlist}
            disabled={inWatchlist}
            className={`px-6 py-2 rounded ${
              inWatchlist
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
          </button>
        </div>
      </div>

      {relatedMovies.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Related Movies</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {relatedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetail;
```

---

## ❌ Error Handling

### Global Error Handler

```typescript
// src/services/errorHandler.ts

export interface ApiError {
  status: number;
  message: string;
  details?: Record<string, any>;
}

export const handleApiError = (error: any): ApiError => {
  if (error.response) {
    return {
      status: error.response.status,
      message: error.response.data?.detail || error.response.statusText,
      details: error.response.data,
    };
  } else if (error.request) {
    return {
      status: 0,
      message: 'No response from server',
    };
  } else {
    return {
      status: 0,
      message: error.message || 'Unknown error',
    };
  }
};
```

### Error Boundary Component

```typescript
// src/components/ErrorBoundary.tsx

import React, { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-red-100 border border-red-400 rounded">
          <h1 className="text-red-800 font-bold">Something went wrong</h1>
          <p className="text-red-700">{this.state.error?.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

---

## 🎯 Testing

### API Integration Tests

```typescript
// src/services/__tests__/api.test.ts

import { describe, it, expect, beforeEach } from 'vitest';
import { apiClient } from '../api';

describe('API Client', () => {
  it('should fetch movies list', async () => {
    const response = await apiClient.get('/movies/');
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('results');
  });

  it('should fetch movie detail', async () => {
    const response = await apiClient.get('/movies/1/');
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('title_en');
  });

  it('should handle authentication', async () => {
    const response = await apiClient.post('/auth/login/', {
      username: 'testuser',
      password: 'test123',
    });
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('access');
  });
});
```

---

## 📝 Setup Checklist

- [ ] Copy API configuration from backend
- [ ] Create `.env.development` and `.env.production` files
- [ ] Set up AuthContext for authentication
- [ ] Create custom hooks for API calls
- [ ] Configure Axios interceptors
- [ ] Test authentication flow
- [ ] Build movie list and detail pages
- [ ] Implement watchlist functionality
- [ ] Add error handling and error boundaries
- [ ] Set up unit tests
- [ ] Test with production API endpoint

---

**Frontend integration is ready to implement!** 🎬
