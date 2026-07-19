import { Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useHallerAuth } from "@/contexts/HallerAuthContext";
import { Search, Menu, User, LogOut } from "lucide-react";
import { mediaUrl } from "@/services/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { haller, logout: logoutHaller, isHallerAuthenticated } = useHallerAuth();
  const firstName = user?.name?.trim().split(/\s+/)[0] || "User";
  const initials = firstName.charAt(0).toUpperCase();
  const profileImage = mediaUrl(user?.profile_image);
  const hallerFirstName = haller?.name?.trim().split(/\s+/)[0] || "Haller";
  const hallerInitials = hallerFirstName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <span className="font-serif text-xl font-bold tracking-tight text-primary">
            Muv Mandu
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium flex-1">
          <Link href="/browse" className="transition-colors hover:text-primary">
            Browse
          </Link>
          <Link href="/recommendations" className="transition-colors hover:text-primary">
            For You
          </Link>
          <Link href="/decades" className="transition-colors hover:text-primary">
            Eras
          </Link>
          <Link href="/halls" className="transition-colors hover:text-primary">
            Halls
          </Link>
          <Link href="/mood" className="transition-colors hover:text-primary">
            Moods
          </Link>
          {user?.role === "SUPER_ADMIN" && (
            <Link href="/admin" className="transition-colors hover:text-primary">
              Admin
            </Link>
          )}
          {user?.role === "HALL_OWNER" && (
            <Link href="/haller" className="transition-colors hover:text-primary">
              Haller
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-4 ml-auto">
          <Link href="/browse" className="hidden md:flex text-muted-foreground hover:text-foreground transition-colors">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Link>

          <ThemeToggle />

          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-10 max-w-40 gap-2 rounded-full pl-1.5 pr-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={profileImage} alt={user.name} className="object-cover" />
                    <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="max-w-20 truncate text-sm font-medium max-[420px]:hidden sm:max-w-28">
                    {firstName}
                  </span>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile & Watchlist</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : isHallerAuthenticated && haller ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-10 max-w-40 gap-2 rounded-full pl-1.5 pr-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                      {hallerInitials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="max-w-20 truncate text-sm font-medium max-[420px]:hidden sm:max-w-28">
                    {hallerFirstName}
                  </span>
                  <span className="sr-only">Toggle haller menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{haller.name}</p>
                    <p className="text-xs text-muted-foreground">{haller.email}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/haller" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Haller Dashboard</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logoutHaller} className="text-red-600 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Join</Link>
              </Button>
            </div>
          )}

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
