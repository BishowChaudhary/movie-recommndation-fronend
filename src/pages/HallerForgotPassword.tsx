import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle, Loader2, Mail } from "lucide-react";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { extractApiErrorMessage, hallerAuthAPI } from "@/services/api";

export default function HallerForgotPassword() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"request" | "confirm">("request");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Reset Haller Password - MuvMandu";
  }, []);

  const handleRequestOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await hallerAuthAPI.requestPasswordReset(email);
      setMessage(response.message);
      setStep("confirm");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirm = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Enter the 6 digit OTP from your email.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await hallerAuthAPI.confirmPasswordReset(email, otp.trim(), password, confirmPassword);
      setMessage(response.message);
      setTimeout(() => setLocation("/haller/login"), 1000);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-xl md:p-8">
        <Link
          href="/haller/login"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to haller sign in
        </Link>

        <h1 className="mb-2 font-serif text-3xl font-bold">Reset haller password</h1>
        <p className="mb-6 text-muted-foreground">
          {step === "request"
            ? "Enter your haller account email and we'll send a reset OTP."
            : "Enter the OTP we sent, then choose a new password."}
        </p>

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
        <ApiErrorLogPanel />

        {step === "request" ? (
          <form onSubmit={handleRequestOtp} className="mt-5 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="haller-reset-email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="haller-reset-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="owner@example.com"
                  className="h-11 pl-10"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  Send reset OTP
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleConfirm} className="mt-5 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="haller-reset-otp">OTP code</Label>
              <Input
                id="haller-reset-otp"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                className="h-14 text-center font-mono text-2xl tracking-[0.45em]"
                placeholder="000000"
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="haller-reset-password">New password</Label>
              <Input
                id="haller-reset-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-11"
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="haller-reset-confirm-password">Confirm password</Label>
              <Input
                id="haller-reset-confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="h-11"
                disabled={isSubmitting}
              />
            </div>

            <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save password"
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="h-9 w-full text-sm"
              disabled={isSubmitting}
              onClick={() => setStep("request")}
            >
              Use a different email or resend OTP
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
