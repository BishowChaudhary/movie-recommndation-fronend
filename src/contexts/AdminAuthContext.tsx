import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  AdminUser,
  adminAuthAPI,
  clearAdminAuth,
  getStoredAdminUser,
} from "@/services/adminApi";

interface AdminAuthContextValue {
  admin: AdminUser | null;
  isAdminAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(getStoredAdminUser);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const data = await adminAuthAPI.login(email, password);
      setAdmin(data.user);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await adminAuthAPI.logout();
    setAdmin(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{ admin, isAdminAuthenticated: !!admin, isLoading, login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
