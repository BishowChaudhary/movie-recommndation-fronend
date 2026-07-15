export function Footer() {
  return (
    <footer className="border-t bg-card py-12 md:py-16 md:pb-12 pb-24">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-primary">नेपाली Cinema</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              A love letter to Nepali film. Celebrating the stories, the drama, and the art of Kollywood.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Discover</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/browse" className="hover:text-primary transition-colors">Browse Catalog</a></li>
              <li><a href="/decades" className="hover:text-primary transition-colors">Decade Explorer</a></li>
              <li><a href="/halls" className="hover:text-primary transition-colors">Cinema Halls</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Account</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/profile" className="hover:text-primary transition-colors">Profile</a></li>
              <li><a href="/recommendations" className="hover:text-primary transition-colors">Watchlist</a></li>
              <li><a href="/login" className="hover:text-primary transition-colors">Sign In</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-8 text-xs text-muted-foreground">
          <p>Made with love for Nepali cinema • नेपाली चलचित्रप्रतिको मायाको साथ</p>
          <p>© {new Date().getFullYear()} Nepali Cinema. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
