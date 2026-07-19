import { useQuery } from "@tanstack/react-query";
import {
  Activity, AlertCircle, BarChart3, Clock, Film, Loader2,
  Star, Theater, TrendingUp, Users,
} from "lucide-react";
import { adminDashboardAPI, type DashboardStats } from "@/services/adminApi";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ACTION_COLORS: Record<string, string> = {
  CREATE: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  UPDATE: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  DELETE: "bg-destructive/10 text-destructive",
  APPROVE: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  REJECT: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  PUBLISH: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  LOGIN: "bg-muted text-foreground",
};

function StatCard({
  label, value, icon, accent = false, alert = false,
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  accent?: boolean;
  alert?: boolean;
}) {
  return (
    <Card className={`border-border bg-card ${alert ? "border-orange-300 dark:border-orange-700/50" : ""}`}>
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
            alert ? "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400" : accent ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
          }`}
        >
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className={`text-2xl font-bold ${alert ? "text-orange-600 dark:text-orange-400" : "text-foreground"}`}>
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function DashboardContent({ stats }: { stats: DashboardStats }) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">MuvMandu Movie Admin Panel overview</p>
      </div>

      {/* Alert row */}
      {(stats.pending_haller_applications > 0 || stats.pending_hall_approvals > 0) && (
        <div className="flex flex-wrap gap-3">
          {stats.pending_haller_applications > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm text-orange-700 dark:border-orange-700/40 dark:bg-orange-900/20 dark:text-orange-300">
              <AlertCircle className="h-4 w-4" />
              {stats.pending_haller_applications} pending haller application(s) need review
            </div>
          )}
          {stats.pending_hall_approvals > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm text-orange-700 dark:border-orange-700/40 dark:bg-orange-900/20 dark:text-orange-300">
              <AlertCircle className="h-4 w-4" />
              {stats.pending_hall_approvals} pending hall approval(s) need review
            </div>
          )}
        </div>
      )}

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Movies" value={stats.total_movies} icon={<Film className="h-6 w-6" />} accent />
        <StatCard label="Active Movies" value={stats.active_movies} icon={<Film className="h-6 w-6" />} />
        <StatCard label="Upcoming" value={stats.upcoming_movies} icon={<Clock className="h-6 w-6" />} />
        <StatCard label="Featured" value={stats.featured_movies} icon={<Star className="h-6 w-6" />} />
        <StatCard label="Total Genres" value={stats.total_genres} icon={<BarChart3 className="h-6 w-6" />} />
        <StatCard label="Total Cast" value={stats.total_cast} icon={<Users className="h-6 w-6" />} />
        <StatCard label="Total Directors" value={stats.total_directors} icon={<Film className="h-6 w-6" />} />
        <StatCard label="Total Halls" value={stats.total_halls} icon={<Theater className="h-6 w-6" />} />
        <StatCard label="Total Hallers" value={stats.total_hallers} icon={<Users className="h-6 w-6" />} />
        <StatCard label="Pending Hallers" value={stats.pending_haller_applications} icon={<AlertCircle className="h-6 w-6" />} alert={stats.pending_haller_applications > 0} />
        <StatCard label="Pending Halls" value={stats.pending_hall_approvals} icon={<Theater className="h-6 w-6" />} alert={stats.pending_hall_approvals > 0} />
        <StatCard label="Today Shows" value={stats.today_shows} icon={<TrendingUp className="h-6 w-6" />} />
      </div>

      {/* Bottom row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top movie */}
        {stats.top_movie && (
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                <TrendingUp className="mr-2 inline h-4 w-4 text-primary" />
                Top Movie by Popularity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-foreground">{stats.top_movie.title}</p>
            </CardContent>
          </Card>
        )}

        {/* Recent activity */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              <Activity className="mr-2 inline h-4 w-4 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {stats.recent_activities.length === 0 && (
              <p className="text-sm text-muted-foreground">No recent activity</p>
            )}
            {stats.recent_activities.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-center gap-3 text-sm">
                <Badge
                  className={`shrink-0 text-xs ${ACTION_COLORS[log.action_type] ?? "bg-muted text-muted-foreground"}`}
                >
                  {log.action_type}
                </Badge>
                <span className="flex-1 truncate text-foreground">
                  {log.admin_name} — {log.object_name ?? log.module_name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(log.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function MovieAdminDashboard() {
  const { data: stats, isLoading, error } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: adminDashboardAPI.stats,
    refetchInterval: 30000,
  });

  return (
    <AdminLayout>
      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-destructive">
          Failed to load dashboard stats. Make sure the backend is running.
        </div>
      )}
      {stats && <DashboardContent stats={stats} />}
    </AdminLayout>
  );
}
