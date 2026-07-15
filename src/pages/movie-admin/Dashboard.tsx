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
  CREATE: "bg-green-900 text-green-300",
  UPDATE: "bg-blue-900 text-blue-300",
  DELETE: "bg-red-900 text-red-300",
  APPROVE: "bg-emerald-900 text-emerald-300",
  REJECT: "bg-orange-900 text-orange-300",
  PUBLISH: "bg-purple-900 text-purple-300",
  LOGIN: "bg-zinc-800 text-zinc-300",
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
    <Card className={`border-zinc-800 bg-zinc-900 ${alert ? "border-orange-700/50" : ""}`}>
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${
            alert ? "bg-orange-900/40 text-orange-400" : accent ? "bg-red-600/20 text-red-400" : "bg-zinc-800 text-zinc-400"
          }`}
        >
          {icon}
        </div>
        <div>
          <p className="text-sm text-zinc-500">{label}</p>
          <p className={`text-2xl font-bold ${alert ? "text-orange-400" : "text-white"}`}>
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
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-zinc-500">MuvMandu Movie Admin Panel overview</p>
      </div>

      {/* Alert row */}
      {(stats.pending_haller_applications > 0 || stats.pending_hall_approvals > 0) && (
        <div className="flex flex-wrap gap-3">
          {stats.pending_haller_applications > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-orange-700/40 bg-orange-900/20 px-4 py-2 text-sm text-orange-300">
              <AlertCircle className="h-4 w-4" />
              {stats.pending_haller_applications} pending haller application(s) need review
            </div>
          )}
          {stats.pending_hall_approvals > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-orange-700/40 bg-orange-900/20 px-4 py-2 text-sm text-orange-300">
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
          <Card className="border-zinc-800 bg-zinc-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">
                <TrendingUp className="mr-2 inline h-4 w-4 text-red-500" />
                Top Movie by Popularity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-white">{stats.top_movie.title}</p>
            </CardContent>
          </Card>
        )}

        {/* Recent activity */}
        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-zinc-400">
              <Activity className="mr-2 inline h-4 w-4 text-red-500" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {stats.recent_activities.length === 0 && (
              <p className="text-sm text-zinc-600">No recent activity</p>
            )}
            {stats.recent_activities.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-center gap-3 text-sm">
                <Badge
                  className={`shrink-0 text-xs ${ACTION_COLORS[log.action_type] ?? "bg-zinc-800 text-zinc-400"}`}
                >
                  {log.action_type}
                </Badge>
                <span className="flex-1 truncate text-zinc-300">
                  {log.admin_name} — {log.object_name ?? log.module_name}
                </span>
                <span className="text-xs text-zinc-600">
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
          <Loader2 className="h-8 w-8 animate-spin text-red-500" />
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-red-800 bg-red-950 p-4 text-red-400">
          Failed to load dashboard stats. Make sure the backend is running.
        </div>
      )}
      {stats && <DashboardContent stats={stats} />}
    </AdminLayout>
  );
}
