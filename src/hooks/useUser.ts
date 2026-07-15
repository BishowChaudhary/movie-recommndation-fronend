import { useState, useEffect } from "react";

export interface UserState {
  name: string | null;
  watchlist: string[];
  ratings: Record<string, number>;
  history: string[];
  preferences: string[];
}

const DEFAULT_STATE: UserState = {
  name: null,
  watchlist: [],
  ratings: {},
  history: [],
  preferences: [],
};

export function useUser() {
  const [user, setUser] = useState<UserState>(() => {
    try {
      const stored = localStorage.getItem("nepali_cinema_user");
      return stored ? JSON.parse(stored) : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    localStorage.setItem("nepali_cinema_user", JSON.stringify(user));
  }, [user]);

  const login = (name: string) => setUser((prev) => ({ ...prev, name }));
  const logout = () => setUser(DEFAULT_STATE);

  const toggleWatchlist = (movieId: string) => {
    setUser((prev) => {
      const isWatchlisted = prev.watchlist.includes(movieId);
      return {
        ...prev,
        watchlist: isWatchlisted
          ? prev.watchlist.filter((id) => id !== movieId)
          : [...prev.watchlist, movieId],
      };
    });
  };

  const rateMovie = (movieId: string, rating: number) => {
    setUser((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [movieId]: rating },
    }));
  };

  const addToHistory = (movieId: string) => {
    setUser((prev) => ({
      ...prev,
      history: [movieId, ...prev.history.filter((id) => id !== movieId)].slice(0, 50),
    }));
  };

  const setPreferences = (genres: string[]) => {
    setUser((prev) => ({ ...prev, preferences: genres }));
  };

  return { user, login, logout, toggleWatchlist, rateMovie, addToHistory, setPreferences };
}
