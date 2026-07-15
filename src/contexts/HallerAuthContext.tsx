import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import {
  clearStoredHallerAuth,
  extractApiErrorMessage,
  getStoredHallerAccount,
  hallerAuthAPI,
  HallerAccountResponse,
  HallerRegisterPayload,
  HallerRegisterResponse,
} from "@/services/api";

interface HallerAuthContextType {
  haller: HallerAccountResponse | null;
  isHallerAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<HallerAccountResponse>;
  register: (payload: HallerRegisterPayload) => Promise<HallerRegisterResponse>;
  logout: () => Promise<void>;
  refreshHaller: () => Promise<HallerAccountResponse | null>;
  clearError: () => void;
}

const HallerAuthContext = createContext<HallerAuthContextType | undefined>(undefined);

export const HallerAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [haller, setHaller] = useState<HallerAccountResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setHaller(getStoredHallerAccount());
    } catch {
      clearStoredHallerAuth();
      setHaller(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      setIsLoading(true);
      const response = await hallerAuthAPI.login(email, password);
      setHaller(response.haller);
      return response.haller;
    } catch (err) {
      const message = extractApiErrorMessage(err);
      const data = (err as { response?: { data?: { code?: string; detail?: { code?: string } } } })?.response?.data;
      const verificationCode = data?.detail?.code || data?.code;
      if (verificationCode !== "HALLER_EMAIL_VERIFICATION_REQUIRED") {
        setError(message);
      }
      const apiError = new Error(message) as Error & { response?: unknown };
      apiError.response = (err as { response?: unknown })?.response;
      throw apiError;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: HallerRegisterPayload) => {
    try {
      setError(null);
      setIsLoading(true);
      return await hallerAuthAPI.register(payload);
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

  const refreshHaller = async () => {
    try {
      const fresh = await hallerAuthAPI.me();
      setHaller(fresh);
      return fresh;
    } catch {
      return null;
    }
  };

  const logout = async () => {
    try {
      await hallerAuthAPI.logout();
    } finally {
      setHaller(null);
      setError(null);
    }
  };

  return (
    <HallerAuthContext.Provider
      value={{
        haller,
        isHallerAuthenticated: !!haller,
        isLoading,
        error,
        login,
        register,
        logout,
        refreshHaller,
        clearError: () => setError(null),
      }}
    >
      {children}
    </HallerAuthContext.Provider>
  );
};

export const useHallerAuth = () => {
  const context = useContext(HallerAuthContext);
  if (!context) {
    throw new Error("useHallerAuth must be used within HallerAuthProvider");
  }
  return context;
};
