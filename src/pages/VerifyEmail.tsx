import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { AlertCircle, ArrowRight, CheckCircle, Loader2, MailCheck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authAPI, extractApiErrorMessage, hallerAuthAPI } from "@/services/api";
import { useAuth, type AuthUser } from "@/contexts/AuthContext";
import { useHallerAuth } from "@/contexts/HallerAuthContext";

export default function VerifyEmail() {
  const [, setLocation] = useLocation();
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const isHallerOtp = params.get("type") === "haller";
  const [email, setEmail] = useState(
    params.get("email")
      || sessionStorage.getItem(isHallerOtp ? "muvmandu_pending_haller_email" : "muvmandu_pending_email")
      || "",
  );
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { refreshUser } = useAuth();
  const { refreshHaller } = useHallerAuth();

  useEffect(() => {
    document.title = "Verify Email - MuvMandu";
  }, []);

  const nextPath = (authUser: AuthUser) => {
    if (authUser.role === "HALL_OWNER") {
      return "/haller";
    }
    if (authUser.role === "SUPER_ADMIN") return "/admin";
    return authUser.onboarding_completed ? "/" : "/onboarding";
  };

  const handleVerify = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (!email.trim()) {
      setError("Enter the email address used for this account.");
      return;
    }
    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Enter the 6 digit OTP from your email.");
      return;
    }

    try {
      setIsSubmitting(true);
      if (isHallerOtp) {
        const response = await hallerAuthAPI.verifyEmailOtp(email, otp.trim());
        setMessage(response.message);
        sessionStorage.removeItem("muvmandu_pending_haller_email");
        await refreshHaller();
        setLocation("/haller");
        return;
      }

      const response = await authAPI.verifyEmailOtp(email, otp.trim());
      setMessage(response.message);
      sessionStorage.removeItem("muvmandu_pending_email");
      const authUser = await refreshUser();
      setLocation(authUser ? nextPath(authUser) : "/login");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setMessage(null);

    if (!email.trim()) {
      setError("Enter your email before requesting a new OTP.");
      return;
    }

    try {
      setIsResending(true);
      if (isHallerOtp) {
        const response = await hallerAuthAPI.sendEmailOtp(email);
        setMessage(response.message);
        sessionStorage.setItem("muvmandu_pending_haller_email", email);
      } else {
        const response = await authAPI.sendEmailOtp(email);
        setMessage(response.message);
        sessionStorage.setItem("muvmandu_pending_email", email);
      }
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-lg border bg-card shadow-2xl md:grid-cols-[0.85fr_1.15fr]">
        <aside className="hidden bg-primary p-8 text-primary-foreground md:flex md:flex-col md:justify-between">
          <div>
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-md bg-white/15">
              <MailCheck className="h-6 w-6" />
            </div>
            <h1 className="font-serif text-4xl font-bold leading-tight">Verify your email</h1>
          </div>
          <div className="space-y-3 text-sm text-primary-foreground/80">
            <p>Email OTP keeps fake accounts out and protects recommendation data.</p>
            <p>After verification, the 4-step movie taste setup opens automatically.</p>
          </div>
        </aside>

        <main className="p-6 md:p-10">
          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary md:hidden">
              <MailCheck className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-3xl font-bold">Enter OTP</h2>
            <p className="mt-2 text-muted-foreground">
              Use the 6 digit code from your registration email, or resend a new one.
            </p>
          </div>

          {message && (
            <div className="mb-4 flex gap-3 rounded-md border border-green-200 bg-green-50 p-3 dark:border-green-800 dark:bg-green-900/20">
              <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
              <p className="text-sm font-medium text-green-800 dark:text-green-300">{message}</p>
            </div>
          )}

          {error && (
            <div className="mb-4 flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-3">
              <AlertCircle className="mt-0.5 h-5 w-5 text-destructive" />
              <p className="text-sm font-medium text-destructive">{error}</p>
            </div>
          )}

          <form onSubmit={handleVerify} className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-12"
                placeholder="you@example.com"
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="otp">OTP code</Label>
              <Input
                id="otp"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                className="h-14 text-center font-mono text-2xl tracking-[0.45em]"
                placeholder="000000"
                disabled={isSubmitting}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" className="h-12 flex-1" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify and continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" className="h-12" onClick={handleResend} disabled={isResending}>
                {isResending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Resend
              </Button>
            </div>
          </form>

          <div className="mt-7 text-center text-sm text-muted-foreground">
            Wrong account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Back to sign in
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
