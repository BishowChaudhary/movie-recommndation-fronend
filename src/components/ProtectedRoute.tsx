import React, { useEffect } from "react";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { hasStoredAuthSession } from "@/services/api";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireOnboarding?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requireOnboarding = false }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [, setLocation] = useLocation();

  // Auth is written to sessionStorage before React commits the setUser state
  // update. If a session exists but isAuthenticated is still false, wait for
  // hydration instead of bouncing back to /login.
  const hasStoredSession = hasStoredAuthSession();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      // Only redirect when there is genuinely no session
      if (!hasStoredAuthSession()) {
        setLocation("/login");
      }
      return;
    }
    if (requireOnboarding && user && !user.onboarding_completed) {
      setLocation("/onboarding");
    }
  }, [isAuthenticated, isLoading, requireOnboarding, setLocation, user]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Token exists but React hasn't committed setUser yet — show spinner rather
  // than null, which would fire the useEffect redirect back to /login.
  if (!isAuthenticated && hasStoredSession) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated || (requireOnboarding && user && !user.onboarding_completed)) {
    return null;
  }

  return <>{children}</>;
};
