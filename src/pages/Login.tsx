import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import type { AuthUser } from "@/contexts/AuthContext";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { clearApiErrorLogs } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Film, AlertCircle, Loader2, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error, clearError, isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const nextPath = (authUser: AuthUser) => {
    if (authUser.role === "SUPER_ADMIN") return "/admin";
    return authUser.onboarding_completed ? "/" : "/onboarding";
  };

  useEffect(() => {
    document.title = "Sign In - Nepali Cinema";
    // Only redirect if authenticated and have user data
    if (isAuthenticated && user) {
      console.log("✅ User authenticated, redirecting to:", nextPath(user));
      setLocation(nextPath(user));
    }
  }, [isAuthenticated, user, setLocation]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    clearError();
    
    if (!email.trim() || !password.trim()) {
      setSubmitError("Please enter both email and password");
      return;
    }

    try {
      console.log("🔄 Attempting login for:", email);
      const authUser = await login(email, password);
      console.log("✅ Login successful for:", authUser.email);
      setLocation(nextPath(authUser));
    } catch (err: any) {
      console.error("❌ Login error:", err);
      
      // Check for email verification requirement
      const detail = err?.response?.data?.detail;
      const errorData = err?.response?.data || {};
      const verificationCode = detail?.code || errorData?.code || detail;
      const verificationEmail = detail?.email || errorData?.email || email;
      
      if (verificationCode === "EMAIL_VERIFICATION_REQUIRED" || errorData?.message?.includes("verification")) {
        console.log("📧 Redirecting to email verification");
        clearError();
        setSubmitError(null);
        clearApiErrorLogs();
        sessionStorage.setItem("muvmandu_pending_email", verificationEmail);
        setLocation(`/verify-email?email=${encodeURIComponent(verificationEmail)}`);
        return;
      }
      
      // Display error to user
      const errorMsg = err.message || errorData?.message || errorData?.detail || "Login failed. Please try again.";
      console.error("Error message:", errorMsg);
      setSubmitError(errorMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIEwgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDAsMCwwLDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20 mix-blend-overlay"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-card p-8 rounded-2xl shadow-xl border relative z-10"
      >
        <div className="flex justify-center mb-8">
          <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <Film className="h-8 w-8" />
          </div>
        </div>
        
        <h1 className="font-serif text-3xl font-bold text-center mb-2">Welcome Back</h1>
        <p className="text-center text-muted-foreground mb-8">Sign in to discover your next favorite Nepali film</p>

        {(error || submitError) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3"
          >
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-destructive text-sm font-medium">Login Error</p>
              <p className="text-destructive/80 text-sm">{error || submitError}</p>
            </div>
          </motion.div>
        )}
        <ApiErrorLogPanel />
        
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                id="email" 
                type="email"
                autoComplete="email"
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError();
                }}
                disabled={isLoading}
                className="h-12 pl-10 text-base"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Link href="/forgot-password" className="text-xs font-medium text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input 
              id="password" 
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError();
              }}
              disabled={isLoading}
              className="h-12 text-base"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold group"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </Button>
        </form>
        
        <div className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/register" className="text-primary hover:underline font-medium">
            Create one
          </Link>
        </div>
        <div className="mt-2 text-center text-xs text-muted-foreground">
          Hall owner?{" "}
          <Link href="/haller/login" className="font-medium text-primary hover:underline">
            Sign in to haller dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
