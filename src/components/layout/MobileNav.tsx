import { Link, useLocation } from "wouter";
import { Home, Compass, Heart, User, MapPin } from "lucide-react";

export function MobileNav() {
  const [location] = useLocation();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-background/90 backdrop-blur-lg pb-safe">
      <div className="flex h-16 items-center justify-around px-4">
        <Link href="/" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/browse" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.startsWith('/browse') ? 'text-primary' : 'text-muted-foreground'}`}>
          <Compass className="h-5 w-5" />
          <span className="text-[10px] font-medium">Browse</span>
        </Link>
        <Link href="/halls" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.startsWith('/halls') ? 'text-primary' : 'text-muted-foreground'}`}>
          <MapPin className="h-5 w-5" />
          <span className="text-[10px] font-medium">Halls</span>
        </Link>
        <Link href="/recommendations" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.startsWith('/recommendations') ? 'text-primary' : 'text-muted-foreground'}`}>
          <Heart className="h-5 w-5" />
          <span className="text-[10px] font-medium">For You</span>
        </Link>
        <Link href="/profile" className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.startsWith('/profile') ? 'text-primary' : 'text-muted-foreground'}`}>
          <User className="h-5 w-5" />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </div>
    </div>
  );
}
