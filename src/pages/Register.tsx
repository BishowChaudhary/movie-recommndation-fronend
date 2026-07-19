import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle,
  Clapperboard,
  Film,
  Loader2,
  MailCheck,
  ScreenShare,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useHallerAuth } from "@/contexts/HallerAuthContext";

type RegisterRole = "USER" | "HALL_OWNER";

const HALLER_STEPS = [
  { label: "Verify email", icon: MailCheck },
  { label: "Open dashboard", icon: Building2 },
  { label: "Add screens", icon: ScreenShare },
  { label: "Publish shows", icon: Clapperboard },
];

export default function Register() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<RegisterRole>(params.get("role") === "haller" ? "HALL_OWNER" : "USER");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const { register, isLoading, error, clearError, isAuthenticated, user } = useAuth();
  const {
    register: registerHaller,
    isLoading: isHallerLoading,
    error: hallerError,
    clearError: clearHallerError,
    isHallerAuthenticated,
  } = useHallerAuth();
  const [, setLocation] = useLocation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const isHaller = role === "HALL_OWNER";
  const submitting = isLoading || isHallerLoading;

  const activeCopy = useMemo(() => {
    if (isHaller) {
      return {
        title: "Create hall owner account",
        subtitle: "Manage halls, rooms, and movie shows from your haller dashboard.",
        submit: "Create haller account",
      };
    }
    return {
      title: "Join MuvMandu",
      subtitle: "Create your movie profile and get personalized recommendations.",
      submit: "Create viewer account",
    };
  }, [isHaller]);

  useEffect(() => {
    document.title = isHaller ? "Haller Register - MuvMandu" : "Join - MuvMandu";
  }, [isHaller]);

  useEffect(() => {
    if (isHallerAuthenticated) {
      setLocation("/haller");
      return;
    }
    if (isAuthenticated && user) {
      if (user.role === "SUPER_ADMIN") {
        setLocation("/admin");
      } else {
        setLocation(user.onboarding_completed ? "/" : "/onboarding");
      }
    }
  }, [isAuthenticated, isHallerAuthenticated, setLocation, user]);

  const validateForm = (): boolean => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setSubmitError("Name, email, and password are required");
      return false;
    }

    if (isHaller && !phone.trim()) {
      setSubmitError("Phone number is required for hall owner registration");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitError("Please enter a valid email address");
      return false;
    }

    if (password.length < 8) {
      setSubmitError("Password must be at least 8 characters long");
      return false;
    }

    if (password !== confirmPassword) {
      setSubmitError("Passwords do not match");
      return false;
    }

    if (!agreeTerms) {
      setSubmitError("Please agree to the terms and privacy policy");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSuccessMessage(null);

    if (!validateForm()) return;

    try {
      if (isHaller) {
        await registerHaller({
          name,
          email,
          phone,
          password,
          password_confirm: confirmPassword,
        });
        sessionStorage.setItem("muvmandu_pending_haller_email", email);
        setSuccessMessage("Haller account created. Check your email for the verification OTP.");
        setTimeout(() => setLocation(`/verify-email?type=haller&email=${encodeURIComponent(email)}`), 700);
      } else {
        await register({
          name,
          email,
          phone: phone || undefined,
          role: "USER",
          password,
          password_confirm: confirmPassword,
        });
        sessionStorage.setItem("muvmandu_pending_email", email);
        setSuccessMessage("Account created. Check your email for the verification OTP.");
        setTimeout(() => setLocation(`/verify-email?email=${encodeURIComponent(email)}`), 700);
      }
    } catch (err: any) {
      // Map raw backend messages to user-friendly copy
      const raw: string = err.message || "Registration failed. Please try again.";
      const friendlyMap: Record<string, string> = {
        "A user with this email already exists.": "An account with this email already exists. Try logging in.",
        "user with this email already exists.": "An account with this email already exists. Try logging in.",
      };
      setSubmitError(friendlyMap[raw] ?? raw);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-6xl overflow-hidden rounded-lg border bg-card shadow-2xl md:min-h-[calc(100vh-4rem)] lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:block">
          <div className="absolute inset-0 opacity-15">
            <div className="grid h-full grid-cols-6 grid-rows-6">
              {Array.from({ length: 36 }).map((_, index) => (
                <div key={index} className="border border-white/30" />
              ))}
            </div>
          </div>
          <div className="relative z-10 flex h-full flex-col justify-between p-8">
            <div>
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-md bg-white/15">
                {isHaller ? <Building2 className="h-7 w-7" /> : <Film className="h-7 w-7" />}
              </div>
              <motion.div key={role} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/70">
                  {isHaller ? "Haller Registration" : "Viewer Registration"}
                </p>
                <h1 className="font-serif text-5xl font-bold leading-tight">{activeCopy.title}</h1>
                <p className="max-w-md text-base leading-7 text-primary-foreground/80">{activeCopy.subtitle}</p>
              </motion.div>
            </div>

            <div className="grid gap-3">
              {isHaller ? (
                HALLER_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.label} className="flex items-center gap-3 rounded-md border border-white/20 bg-white/10 px-4 py-3">
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{step.label}</span>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-md border border-white/20 bg-white/10 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-sm font-semibold">Movie profile ready after OTP</span>
                  </div>
                  <p className="text-sm leading-6 text-primary-foreground/75">
                    Verify email, choose persona, then unlock the recommendation feed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>

        <main className="flex items-center justify-center p-5 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-xl"
          >
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary lg:hidden">
                  {isHaller ? <Building2 className="h-6 w-6" /> : <Film className="h-6 w-6" />}
                </div>
                <h2 className="font-serif text-3xl font-bold">{activeCopy.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{activeCopy.subtitle}</p>
              </div>
            </div>

            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex gap-3 rounded-md border border-green-200 bg-green-50 p-3 dark:border-green-800 dark:bg-green-900/20"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                <p className="text-sm font-medium text-green-800 dark:text-green-300">{successMessage}</p>
              </motion.div>
            )}

            {(error || hallerError || submitError) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-3 items-center"
              >
                <AlertCircle className="h-4 w-4 flex-shrink-0 text-destructive" />
                <p className="text-sm text-destructive">{error || hallerError || submitError}</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-5">
              <div className="grid grid-cols-2 gap-2 rounded-md bg-muted p-1">
                <RoleButton
                  active={role === "USER"}
                  icon={<User className="h-4 w-4" />}
                  label="Viewer"
                  onClick={() => {
                    setRole("USER");
                    setSubmitError(null);
                    clearHallerError();
                  }}
                />
                <RoleButton
                  active={role === "HALL_OWNER"}
                  icon={<Building2 className="h-4 w-4" />}
                  label="Hall owner"
                  onClick={() => {
                    setRole("HALL_OWNER");
                    setSubmitError(null);
                    clearError();
                  }}
                />
              </div>

              {isHaller && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid gap-2 rounded-md border bg-muted/30 p-3 text-sm text-muted-foreground sm:grid-cols-3"
                >
                  <span className="inline-flex items-center gap-2">
                    <MailCheck className="h-4 w-4 text-primary" />
                    OTP verify
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    Hall details
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clapperboard className="h-4 w-4 text-primary" />
                    Movie shows
                  </span>
                </motion.div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">Full name</Label>
                <Input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder={isHaller ? "Hall owner full name" : "enter your full name"}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError();
                    clearHallerError();
                  }}
                  disabled={submitting}
                  className="h-11 text-sm"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError();
                      clearHallerError();
                    }}
                    disabled={submitting}
                    className="h-11 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone {isHaller ? <span className="text-primary">*</span> : null}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={isHaller ? "Required for hall owner" : "Optional"}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError();
                      clearHallerError();
                    }}
                    disabled={submitting}
                    className="h-11 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError();
                      clearHallerError();
                    }}
                    disabled={submitting}
                    className="h-11 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="text-sm font-medium">Confirm</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      clearError();
                      clearHallerError();
                    }}
                    disabled={submitting}
                    className="h-11 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2 py-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked);
                    clearError();
                    clearHallerError();
                  }}
                  disabled={submitting}
                  className="mt-1"
                />
                <label htmlFor="terms" className="text-xs text-muted-foreground">
                  I agree to the terms and privacy policy
                </label>
              </div>

              <Button type="submit" className="h-12 w-full text-sm font-semibold" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    {activeCopy.submit}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-7 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href={isHaller ? "/haller/login" : "/login"} className="font-medium text-primary hover:underline">
                Sign in
              </Link>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function RoleButton({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-12 items-center justify-center gap-2 rounded-sm text-sm font-semibold transition-colors ${
        active ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
