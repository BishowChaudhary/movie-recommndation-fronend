import { useState } from "react";
import { useLocation } from "wouter";
import { Film, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { extractApiErrorMessage } from "@/services/api";

export default function MovieAdminLogin() {
  const { login, isLoading } = useAdminAuth();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/movie-admin/dashboard");
    } catch (err) {
      setError(extractApiErrorMessage(err));
      toast.error("Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="w-full max-w-md space-y-8 px-6">
        {/* Logo */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-600">
            <Film className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">MuvMandu Admin</h1>
          <p className="mt-1 text-sm text-zinc-400">Super Admin access only</p>
        </div>

        {/* Card */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8">
          <div className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-red-500" />
            Restricted panel — authorized administrators only
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@muvmandu.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-zinc-700 bg-zinc-800 pl-10 text-white placeholder:text-zinc-500 focus:border-red-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-300">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-zinc-700 bg-zinc-800 pl-10 text-white placeholder:text-zinc-500 focus:border-red-500"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-md border border-red-800 bg-red-950 px-3 py-2 text-sm text-red-400">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="mr-2 h-4 w-4" />
              )}
              Sign in to Admin Panel
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-zinc-600">
          MuvMandu Movie Admin Panel © 2026
        </p>
      </div>
    </div>
  );
}
