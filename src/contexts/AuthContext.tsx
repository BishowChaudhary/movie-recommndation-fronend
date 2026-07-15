import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  authAPI,
  AuthUserResponse,
  clearStoredAuth,
  extractApiErrorMessage,
  getStoredAuthUser,
  RegisterPayload,
  RegisterResponse,
  updateStoredAuthUser,
  UserProfileDetails,
  UserRole,
} from "@/services/api";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  profile_image?: string | null;
  onboarding_completed: boolean;
  profile?: UserProfileDetails | null;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<RegisterResponse>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<AuthUser | null>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const toAuthUser = (user: AuthUserResponse): AuthUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  profile_image: user.profile_image,
  onboarding_completed: user.onboarding_completed,
  profile: user.profile,
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser = getStoredAuthUser();
        if (storedUser) {
          setUser(toAuthUser(storedUser));
        } else {
          setUser(null);
        }
      } catch {
        clearStoredAuth();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      setIsLoading(true);
      console.log("[AuthContext] Starting login for:", email);
      
      const response = await authAPI.login(email, password);
      console.log("[AuthContext] Login response received:", response.user.email);
      
      // Create userData and set state
      const userData = toAuthUser(response.user);
      setUser(userData);
      
      console.log("[AuthContext] User state updated, auth complete");
      return userData;
    } catch (err) {
      const message = extractApiErrorMessage(err);
      console.error("[AuthContext] Login error:", message);

      // Don't surface error UI for the email-verification flow — Login.tsx redirects silently
      const respData = (err as { response?: { data?: { code?: string; detail?: { code?: string } } } })?.response?.data;
      const verificationCode = respData?.detail?.code || respData?.code;
      if (verificationCode !== "EMAIL_VERIFICATION_REQUIRED") {
        setError(message);
      }

      // Preserve full response so Login.tsx can inspect detail/code
      const apiError = new Error(message) as Error & { response?: unknown };
      apiError.response = (err as { response?: unknown })?.response;
      throw apiError;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: RegisterPayload) => {
    try {
      setError(null);
      setIsLoading(true);
      const response = await authAPI.register(payload);
      return response;
    } catch (err) {
      const message = extractApiErrorMessage(err);
      setError(message);
      const apiError = new Error(message) as Error & { response?: unknown };
      apiError.response = (err as { response?: unknown })?.response;
      throw apiError;
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const profile = await authAPI.getProfile();
      const userData = toAuthUser(profile);
      updateStoredAuthUser(profile);
      setUser(userData);
      return userData;
    } catch {
      return null;
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } finally {
      setUser(null);
      setError(null);
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        error,
        login,
        register,
        logout,
        refreshUser,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
