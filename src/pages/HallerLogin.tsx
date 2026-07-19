import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AlertCircle, ArrowRight, Building2, Loader2, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clearApiErrorLogs } from "@/services/api";
import { useHallerAuth } from "@/contexts/HallerAuthContext";

export default function HallerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { login, isLoading, error, clearError, isHallerAuthenticated } = useHallerAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title = "Haller Sign In - MuvMandu";
    if (isHallerAuthenticated) setLocation("/haller");
  }, [isHallerAuthenticated, setLocation]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    clearError();

    if (!email.trim() || !password.trim()) {
      setSubmitError("Please enter both email and password");
      return;
    }

    try {
      await login(email, password);
      setLocation("/haller");
    } catch (err: any) {
      const detail = err?.response?.data?.detail;
      const data = err?.response?.data || {};
      const verificationCode = detail?.code || data?.code || detail;
      const verificationEmail = detail?.email || data?.email || email;

      if (verificationCode === "HALLER_EMAIL_VERIFICATION_REQUIRED") {
        clearError();
        clearApiErrorLogs();
        sessionStorage.setItem("muvmandu_pending_haller_email", verificationEmail);
        setLocation(`/verify-email?type=haller&email=${encodeURIComponent(verificationEmail)}`);
        return;
      }

      setSubmitError(err.message || data?.detail || "Haller login failed. Please try again.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      <div className="absolute inset-0 bg-primary/5" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md rounded-lg border bg-card p-8 shadow-2xl"
      >
        <div className="mb-8 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Building2 className="h-8 w-8" />
          </div>
        </div>

        <h1 className="mb-2 text-center font-serif text-3xl font-bold">Haller Sign In</h1>
        <p className="mb-8 text-center text-sm text-muted-foreground">
          Sign in with your hall owner credentials to manage applications, halls, screens, and shows.
        </p>

        {(error || submitError) && (
          <div className="mb-5 flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <div>
              <p className="text-sm font-medium text-destructive">Haller Login Error</p>
              <p className="text-sm text-destructive/80">{error || submitError}</p>
            </div>
          </div>
        )}
        <ApiErrorLogPanel />

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="haller-email">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="haller-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError();
                }}
                placeholder="owner@example.com"
                className="h-12 pl-10"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="haller-password">Password</Label>
              <Link href="/haller/forgot-password" className="text-xs font-medium text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input
              id="haller-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                clearError();
              }}
              placeholder="Enter your haller password"
              className="h-12"
              disabled={isLoading}
            />
          </div>

          <Button type="submit" className="h-12 w-full font-semibold" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in to haller dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </form>

        <div className="mt-7 text-center text-sm text-muted-foreground">
          Need a hall owner account?{" "}
          <Link href="/register?role=haller" className="font-medium text-primary hover:underline">
            Register as haller
          </Link>
        </div>
        <div className="mt-2 text-center text-xs text-muted-foreground">
          Viewer account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in as viewer
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
