import { useEffect } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clapperboard,
  Clock,
  Film,
  Loader2,
  ScreenShare,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { HallerLayout } from "@/components/haller/HallerLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hallerAPI, type HallerApplicationStatus } from "@/services/api";

const STATUS_TONE: Record<HallerApplicationStatus, string> = {
  PENDING: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  APPROVED: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  REJECTED: "border-destructive/40 bg-destructive/10 text-destructive",
  SUSPENDED: "border-destructive/40 bg-destructive/10 text-destructive",
  NEED_MORE_INFO: "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400",
};

export default function HallerOverview() {
  useEffect(() => {
    document.title = "Overview · Haller Dashboard";
  }, []);

  const { data: dashboard, isLoading } = useQuery({
    queryKey: ["haller-dashboard"],
    queryFn: hallerAPI.dashboard,
  });
  const { data: showtimes = [] } = useQuery({
    queryKey: ["haller-showtimes"],
    queryFn: hallerAPI.showtimes,
  });

  const status = dashboard?.application_status ?? "PENDING";
  const isApproved = status === "APPROVED";

  return (
    <HallerLayout title="Overview" subtitle="Your halls, screens and shows at a glance">
      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-8">
          {/* Application status */}
          <div className={`flex flex-wrap items-center gap-3 rounded-xl border p-4 ${STATUS_TONE[status]}`}>
            {isApproved ? <CheckCircle2 className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
            <div className="flex-1">
              <p className="font-semibold">
                Application status: <Badge variant="outline" className="border-current align-middle">{status.replace(/_/g, " ")}</Badge>
              </p>
              <p className="text-sm opacity-90">
                {isApproved
                  ? "You're verified — add screens and publish movie shows."
                  : "Complete your KYC application to unlock screens and shows."}
              </p>
            </div>
            {!isApproved && (
              <Button asChild size="sm" variant="outline" className="border-current">
                <Link href="/haller/application">Go to application <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            )}
          </div>

          {/* Stat grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard icon={<Building2 />} label="Total halls" value={dashboard?.total_halls ?? 0} />
            <StatCard icon={<CheckCircle2 />} label="Approved" value={dashboard?.approved_halls ?? 0} accent />
            <StatCard icon={<ScreenShare />} label="Screens" value={dashboard?.total_rooms ?? 0} />
            <StatCard icon={<CalendarClock />} label="Today shows" value={dashboard?.today_shows ?? 0} />
            <StatCard icon={<Clock />} label="Upcoming" value={dashboard?.upcoming_shows ?? 0} />
            <StatCard icon={<Film />} label="Now showing" value={dashboard?.now_showing_movies ?? 0} />
          </div>

          {/* Profile completion */}
          <div className="rounded-xl border bg-card p-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium">Profile completion</span>
              <span className="text-muted-foreground">{dashboard?.profile_completion_percentage ?? 0}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60 transition-all"
                style={{ width: `${dashboard?.profile_completion_percentage ?? 0}%` }}
              />
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid gap-4 sm:grid-cols-3">
            <QuickAction href="/haller/halls" icon={<Building2 className="h-5 w-5" />} title="Manage halls" desc="Add halls, set location & image" />
            <QuickAction href="/haller/screens" icon={<ScreenShare className="h-5 w-5" />} title="Add screens" desc="Define rooms & capacity" locked={!isApproved} />
            <QuickAction href="/haller/shows" icon={<Clapperboard className="h-5 w-5" />} title="Publish shows" desc="Schedule the latest movies" locked={!isApproved} />
          </div>

          {/* Recent shows */}
          <div className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold">
              <TrendingUp className="h-5 w-5 text-primary" /> Latest shows
            </h2>
            {showtimes.length === 0 ? (
              <p className="text-sm text-muted-foreground">No shows scheduled yet.</p>
            ) : (
              <div className="space-y-2">
                {showtimes.slice(0, 6).map((show) => (
                  <div key={show.id} className="flex flex-wrap items-center gap-3 rounded-lg border bg-background p-3 text-sm">
                    <Film className="h-4 w-4 text-primary" />
                    <span className="font-medium">{show.movie_name}</span>
                    <span className="text-muted-foreground">{show.hall_name} / {show.screen_name}</span>
                    <Badge variant="outline">{show.show_date}</Badge>
                    <Badge variant="secondary">{show.start_time.slice(0, 5)}–{show.end_time.slice(0, 5)}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </HallerLayout>
  );
}

function StatCard({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: number; accent?: boolean }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div
        className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${
          accent ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
        } [&>svg]:h-5 [&>svg]:w-5`}
      >
        {icon}
      </div>
      <p className="font-serif text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function QuickAction({
  href,
  icon,
  title,
  desc,
  locked,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  locked?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-accent"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">{icon}</div>
      <div className="flex-1">
        <p className="font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{locked ? "Unlocks after approval" : desc}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
