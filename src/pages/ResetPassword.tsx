import { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authAPI, extractApiErrorMessage } from "@/services/api";

export default function ResetPassword() {
  const [, params] = useRoute("/reset-password/:uid/:token");
  const [, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Set New Password - MuvMandu";
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    if (!params?.uid || !params?.token) {
      setError("Password reset link is missing required values.");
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
      const response = await authAPI.confirmPasswordReset(params.uid, params.token, password, confirmPassword);
      setMessage(response.message);
      setTimeout(() => setLocation("/login"), 1000);
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-xl md:p-8">
        <h1 className="mb-2 font-serif text-3xl font-bold">Set new password</h1>
        <p className="mb-6 text-muted-foreground">Choose a new password for your MuvMandu account.</p>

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

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">New password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-11"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm password</Label>
            <Input
              id="confirm-password"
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
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/login" className="font-medium text-primary hover:underline">
            Return to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
