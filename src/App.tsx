import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import { HallerAuthProvider, useHallerAuth } from "@/contexts/HallerAuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

// Public pages
import Home from "@/pages/Home";
import Browse from "@/pages/Browse";
import MovieDetail from "@/pages/MovieDetail";
import Recommendations from "@/pages/Recommendations";
import MoodPicker from "@/pages/MoodPicker";
import Decades from "@/pages/Decades";
import Halls from "@/pages/Halls";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import HallerLogin from "@/pages/HallerLogin";
import Register from "@/pages/Register";
import Onboarding from "@/pages/Onboarding";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import HallerForgotPassword from "@/pages/HallerForgotPassword";
import VerifyEmail from "@/pages/VerifyEmail";
import HallerOverview from "@/pages/haller/Overview";
import HallerApplication from "@/pages/haller/Application";
import HallerHalls from "@/pages/haller/Halls";
import HallerScreens from "@/pages/haller/Screens";
import HallerShows from "@/pages/haller/Shows";
import HallerAdvertisements from "@/pages/haller/Advertisements";
import NotFound from "@/pages/not-found";

// Movie Admin pages
import MovieAdminLogin from "@/pages/movie-admin/Login";
import MovieAdminDashboard from "@/pages/movie-admin/Dashboard";
import AdminAdvertisements from "@/pages/movie-admin/Advertisements";
import AdminMovies from "@/pages/movie-admin/Movies";
import MovieForm from "@/pages/movie-admin/MovieForm";
import {
  AdminGenres, AdminMoods, AdminMovieTypes, AdminLanguages,
  AdminCategories, AdminSubCategories,
} from "@/pages/movie-admin/MasterData";
import { AdminCast, AdminDirectors, AdminProducers, AdminWriters } from "@/pages/movie-admin/People";
import {
  AdminHallersPending, AdminHallersApproved, AdminHallersRejected,
  AdminHallsPending, AdminHallsApproved,
} from "@/pages/movie-admin/Hallers";

const queryClient = new QueryClient();

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAdminAuthenticated } = useAdminAuth();
  if (!isAdminAuthenticated) return <Redirect to="/movie-admin/login" />;
  return <>{children}</>;
}

function HallerGuard({ children }: { children: React.ReactNode }) {
  const { isHallerAuthenticated } = useHallerAuth();
  if (!isHallerAuthenticated) return <Redirect to="/haller/login" />;
  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      {/* ── Public / User routes ─────────────────────────────── */}
      <Route path="/" component={Home} />
      <Route path="/browse" component={Browse} />
      <Route path="/movie/:id" component={MovieDetail} />
      <Route path="/recommendations">
        <ProtectedRoute requireOnboarding><Recommendations /></ProtectedRoute>
      </Route>
      <Route path="/mood" component={MoodPicker} />
      <Route path="/decades" component={Decades} />
      <Route path="/halls" component={Halls} />
      <Route path="/profile">
        <ProtectedRoute><Profile /></ProtectedRoute>
      </Route>
      <Route path="/admin">
        <Redirect to="/movie-admin" />
      </Route>
      <Route path="/haller/login" component={HallerLogin} />
      <Route path="/haller/forgot-password" component={HallerForgotPassword} />
      <Route path="/haller/application">
        <HallerGuard><HallerApplication /></HallerGuard>
      </Route>
      <Route path="/haller/halls">
        <HallerGuard><HallerHalls /></HallerGuard>
      </Route>
      <Route path="/haller/screens">
        <HallerGuard><HallerScreens /></HallerGuard>
      </Route>
      <Route path="/haller/shows">
        <HallerGuard><HallerShows /></HallerGuard>
      </Route>
      <Route path="/haller/advertisements">
        <HallerGuard><HallerAdvertisements /></HallerGuard>
      </Route>
      <Route path="/haller">
        <HallerGuard><HallerOverview /></HallerGuard>
      </Route>
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/verify-email" component={VerifyEmail} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password/:uid/:token" component={ResetPassword} />
      <Route path="/onboarding">
        <ProtectedRoute><Onboarding /></ProtectedRoute>
      </Route>

      {/* ── Movie Admin routes ───────────────────────────────── */}
      <Route path="/movie-admin/login" component={MovieAdminLogin} />
      <Route path="/movie-admin/dashboard">
        <AdminGuard><MovieAdminDashboard /></AdminGuard>
      </Route>
      <Route path="/movie-admin/movies/create">
        <AdminGuard><MovieForm /></AdminGuard>
      </Route>
      <Route path="/movie-admin/movies/:id/edit">
        <AdminGuard><MovieForm /></AdminGuard>
      </Route>
      <Route path="/movie-admin/movies">
        <AdminGuard><AdminMovies /></AdminGuard>
      </Route>
      <Route path="/movie-admin/advertisements">
        <AdminGuard><AdminAdvertisements /></AdminGuard>
      </Route>
      <Route path="/movie-admin/genres">
        <AdminGuard><AdminGenres /></AdminGuard>
      </Route>
      <Route path="/movie-admin/moods">
        <AdminGuard><AdminMoods /></AdminGuard>
      </Route>
      <Route path="/movie-admin/movie-types">
        <AdminGuard><AdminMovieTypes /></AdminGuard>
      </Route>
      <Route path="/movie-admin/languages">
        <AdminGuard><AdminLanguages /></AdminGuard>
      </Route>
      <Route path="/movie-admin/categories">
        <AdminGuard><AdminCategories /></AdminGuard>
      </Route>
      <Route path="/movie-admin/subcategories">
        <AdminGuard><AdminSubCategories /></AdminGuard>
      </Route>
      <Route path="/movie-admin/cast">
        <AdminGuard><AdminCast /></AdminGuard>
      </Route>
      <Route path="/movie-admin/directors">
        <AdminGuard><AdminDirectors /></AdminGuard>
      </Route>
      <Route path="/movie-admin/producers">
        <AdminGuard><AdminProducers /></AdminGuard>
      </Route>
      <Route path="/movie-admin/writers">
        <AdminGuard><AdminWriters /></AdminGuard>
      </Route>
      <Route path="/movie-admin/hallers/pending">
        <AdminGuard><AdminHallersPending /></AdminGuard>
      </Route>
      <Route path="/movie-admin/hallers/approved">
        <AdminGuard><AdminHallersApproved /></AdminGuard>
      </Route>
      <Route path="/movie-admin/hallers/rejected">
        <AdminGuard><AdminHallersRejected /></AdminGuard>
      </Route>
      <Route path="/movie-admin/halls/pending">
        <AdminGuard><AdminHallsPending /></AdminGuard>
      </Route>
      <Route path="/movie-admin/halls/approved">
        <AdminGuard><AdminHallsApproved /></AdminGuard>
      </Route>
      <Route path="/movie-admin">
        <Redirect to="/movie-admin/dashboard" />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <HallerAuthProvider>
          <AdminAuthProvider>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <Toaster />
            </TooltipProvider>
          </AdminAuthProvider>
        </HallerAuthProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
