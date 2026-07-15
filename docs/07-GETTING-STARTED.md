# Getting Started - Common Development Workflows

## 🚀 Quick Start (5 minutes)

### 1. Install & Run

```bash
# Navigate to project
cd nepali-cinema

# Install dependencies
npm install

# Start dev server
npm run dev

# Open browser
# http://localhost:5173
```

That's it! The app is running. You'll see the home page with featured movies.

---

## 🎯 Common Workflows

### Workflow 1: Adding a New Movie

**Goal**: Add a new movie to the database

**Steps**:
1. Open `src/data/movies.ts`
2. Find the `MOVIES` array
3. Add new movie object before the closing bracket

**Example**:
```typescript
// In src/data/movies.ts
export const MOVIES: Movie[] = [
  // ... existing 97 movies ...
  
  {
    id: "m98",
    title: "New Nepali Film",
    titleNepali: "नयाँ नेपाली फिल्म",
    year: 2024,
    decade: "2020s",
    runtime: 120,
    genres: ["Drama", "Romance"],
    languages: ["Nepali"],
    synopsis: "A story about...",
    synopsisNepali: "को कहानी...",
    director: "Director Name",
    cast: [
      { name: "Actor 1", role: "Character A" },
      { name: "Actor 2", role: "Character B" }
    ],
    rating: 4.5,
    votes: 5000,
    posterImage: "src/assets/posters/image.png",
    backdropImage: "src/assets/backdrops/backdrop.png",
    trailerId: "YouTube_ID",
    moods: ["dramatic", "romantic"],
    popularityScore: 75
  }
];
```

**Verification**:
- Refresh browser (or it auto-reloads)
- Movie appears in Browse page
- Can navigate to movie detail
- Shows in search results

---

### Workflow 2: Modifying a Page

**Goal**: Edit existing page (e.g., add a new section to Home page)

**Steps**:
1. Open `src/pages/Home.tsx`
2. Find the JSX where you want to add content
3. Add new component or modify existing

**Example**: Add a new carousel section
```typescript
// In src/pages/Home.tsx

export default function Home() {
  // ... existing hooks ...
  
  const { data: myMovies } = useMovies({ sort: "newest", limit: 10 });

  return (
    <Layout>
      {/* ... existing sections ... */}
      
      {/* NEW SECTION */}
      <MovieCarousel 
        title="Personal Picks" 
        movies={myMovies}
        onMovieSelect={(id) => navigate(`/movie/${id}`)}
      />
    </Layout>
  );
}
```

**Save** → Browser auto-refreshes → See changes immediately

---

### Workflow 3: Adding a New Component

**Goal**: Create a new reusable component

**Steps**:

1. **Create file** `src/components/movies/NewComponent.tsx`

```typescript
import React from "react";
import { Movie } from "@/data/movies";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface NewComponentProps {
  movie: Movie;
  onSelect?: (id: string) => void;
}

export function NewComponent({ movie, onSelect }: NewComponentProps) {
  return (
    <Card onClick={() => onSelect?.(movie.id)}>
      <CardHeader>
        <CardTitle>{movie.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{movie.synopsis}</p>
      </CardContent>
    </Card>
  );
}
```

2. **Use in a page** (`src/pages/Home.tsx`)

```typescript
import { NewComponent } from "@/components/movies/NewComponent";

export default function Home() {
  return (
    <Layout>
      {movies.map(movie => (
        <NewComponent key={movie.id} movie={movie} onSelect={handleSelect} />
      ))}
    </Layout>
  );
}
```

3. **Verify**
   - Component renders without errors
   - Check browser console for warnings
   - Component responds to user interaction

---

### Workflow 4: Adding a New Page & Route

**Goal**: Create a new page accessible via URL

**Steps**:

1. **Create page** `src/pages/NewPage.tsx`

```typescript
import { Layout } from "@/components/layout/Layout";

export default function NewPage() {
  return (
    <Layout>
      <h1>My New Page</h1>
      <p>Content here...</p>
    </Layout>
  );
}
```

2. **Add route** in `src/App.tsx`

```typescript
import NewPage from "@/pages/NewPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/new-page" component={NewPage} />  {/* ADD THIS */}
      <Route path="/browse" component={Browse} />
      {/* ... other routes ... */}
    </Switch>
  );
}
```

3. **Add navigation link** (in Navbar or wherever)

```typescript
import { Link } from "wouter";

export function Navbar() {
  return (
    <nav>
      <Link href="/new-page">New Page</Link>
    </nav>
  );
}
```

4. **Verify**
   - Visit http://localhost:5173/new-page
   - Page loads and renders
   - Navigation works both ways

---

### Workflow 5: Working with Hooks

**Goal**: Use custom hooks to fetch data

**Steps**:

```typescript
import { useMovies, useMovie } from "@/hooks/useMovies";
import { useUser } from "@/hooks/useUser";
import { useIsMobile } from "@/hooks/use-mobile";

export default function MyComponent() {
  // Fetch all trending movies
  const { data: trending, isLoading } = useMovies({ 
    sort: "trending", 
    limit: 10 
  });
  
  // Get current user
  const { user, toggleWatchlist } = useUser();
  
  // Check if mobile
  const isMobile = useIsMobile();
  
  if (isLoading) {
    return <Skeleton />;
  }
  
  return (
    <div>
      {/* Show different layout on mobile */}
      {isMobile ? (
        <div>Mobile layout</div>
      ) : (
        <div>Desktop layout</div>
      )}
      
      {/* Show movies */}
      {trending?.map(movie => (
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <button onClick={() => toggleWatchlist(movie.id)}>
            {user.watchlist.includes(movie.id) ? "Remove" : "Add"}
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

### Workflow 6: Using Toast Notifications

**Goal**: Show feedback messages to user

**Steps**:

```typescript
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function MyComponent() {
  const handleSuccess = () => {
    toast.success("Operation completed!", {
      description: "All changes saved"
    });
  };
  
  const handleError = () => {
    toast.error("Something went wrong", {
      description: "Please try again"
    });
  };
  
  const handleAsync = async () => {
    const promise = new Promise(resolve => 
      setTimeout(() => resolve("Done!"), 2000)
    );
    
    toast.promise(promise, {
      loading: "Processing...",
      success: "Completed!",
      error: "Failed"
    });
  };
  
  return (
    <div>
      <Button onClick={handleSuccess}>Show Success</Button>
      <Button onClick={handleError}>Show Error</Button>
      <Button onClick={handleAsync}>Show Async</Button>
    </div>
  );
}
```

---

### Workflow 7: Filtering & Sorting Movies

**Goal**: Implement search/filter functionality

**Steps**:

```typescript
import { useState, useMemo } from "react";
import { useMovies } from "@/hooks/useMovies";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function BrowsePage() {
  const { data: allMovies, isLoading } = useMovies();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  
  // Filter & search movies client-side
  const filteredMovies = useMemo(() => {
    if (!allMovies) return [];
    
    return allMovies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(
        searchQuery.toLowerCase()
      );
      
      const matchesGenre = selectedGenre 
        ? movie.genres.includes(selectedGenre) 
        : true;
      
      return matchesSearch && matchesGenre;
    });
  }, [allMovies, searchQuery, selectedGenre]);
  
  return (
    <div>
      {/* Search input */}
      <Input 
        placeholder="Search movies..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      {/* Genre filter */}
      <div>
        <Button 
          variant={selectedGenre === "Drama" ? "default" : "outline"}
          onClick={() => setSelectedGenre("Drama")}
        >
          Drama
        </Button>
        <Button 
          variant={selectedGenre === "Action" ? "default" : "outline"}
          onClick={() => setSelectedGenre("Action")}
        >
          Action
        </Button>
      </div>
      
      {/* Display results */}
      <div>
        Found {filteredMovies.length} movies
        {filteredMovies.map(movie => (
          <div key={movie.id}>{movie.title}</div>
        ))}
      </div>
    </div>
  );
}
```

---

### Workflow 8: Responsive Design

**Goal**: Make pages work on mobile & desktop

**Steps**:

```typescript
import { useIsMobile } from "@/hooks/use-mobile";

export default function ResponsivePage() {
  const isMobile = useIsMobile();
  
  return (
    <div className={isMobile ? "p-4" : "p-8"}>
      {/* Mobile: 1 column, Desktop: 3 columns */}
      <div className={`grid gap-4 ${
        isMobile ? "grid-cols-1" : "grid-cols-3"
      }`}>
        {/* Grid items */}
      </div>
      
      {/* Show/hide based on screen size */}
      {!isMobile && (
        <div>This only shows on desktop</div>
      )}
      
      {isMobile && (
        <div>This only shows on mobile</div>
      )}
    </div>
  );
}
```

**Or use Tailwind CSS directly**:
```typescript
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
  {/* Responsive grid */}
</div>
```

---

### Workflow 9: Type-Safe Component Props

**Goal**: Create strongly-typed components

**Steps**:

```typescript
import React from "react";
import { Movie } from "@/data/movies";

// Define prop interface
interface MovieListProps {
  movies: Movie[];
  onSelect: (movieId: string) => void;
  maxItems?: number;
  showRating?: boolean;
}

// Typed component
export function MovieList({
  movies,
  onSelect,
  maxItems = 10,
  showRating = true
}: MovieListProps) {
  const displayMovies = maxItems ? movies.slice(0, maxItems) : movies;
  
  return (
    <div>
      {displayMovies.map(movie => (
        <div key={movie.id} onClick={() => onSelect(movie.id)}>
          <h3>{movie.title}</h3>
          {showRating && <span>⭐ {movie.rating}</span>}
        </div>
      ))}
    </div>
  );
}

// Usage is type-checked
<MovieList 
  movies={movies}
  onSelect={handleSelect}
  maxItems={20}
  showRating={true}
/>
```

---

### Workflow 10: Form Handling

**Goal**: Handle user form input

**Steps**:

```typescript
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LoginForm() {
  const form = useForm({
    defaultValues: {
      email: "",
      password: ""
    }
  });
  
  const onSubmit = async (data) => {
    try {
      // Handle login
      console.log("Logging in with:", data);
      toast.success("Logged in!");
    } catch (error) {
      toast.error("Login failed");
    }
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="your@email.com" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        
        <Button type="submit">Sign In</Button>
      </form>
    </Form>
  );
}
```

---

## 🔍 Debugging & Troubleshooting

### Issue: Changes Not Showing in Browser

**Solution**:
1. Check browser console (F12)
2. Hard refresh (Ctrl+Shift+R)
3. Restart dev server (Ctrl+C, then `npm run dev`)

### Issue: TypeScript Errors

**Solution**:
```bash
npm run typecheck
```

Check errors and fix type mismatches:
```typescript
// ❌ Wrong type
const count: string = 5;  // Error: Type 'number' not assignable to 'string'

// ✅ Correct
const count: number = 5;
```

### Issue: Hook in Wrong Context

**Error**: "Can't use hook outside component"

**Solution**: Hooks must be called in React components only
```typescript
// ❌ Wrong: Hook at top level of file
const data = useMovies();

export function MyComponent() {
  return <div>{data}</div>;
}

// ✅ Correct: Hook inside component
export function MyComponent() {
  const data = useMovies();
  return <div>{data}</div>;
}
```

### Issue: Infinite Loop in useEffect

**Error**: Component re-renders endlessly

**Solution**: Add dependency array to useEffect
```typescript
// ❌ Wrong: Runs after every render
useEffect(() => {
  fetchData();
});

// ✅ Correct: Runs only on mount
useEffect(() => {
  fetchData();
}, []);

// ✅ Correct: Runs when dependencies change
useEffect(() => {
  fetchData(movieId);
}, [movieId]);
```

---

## 📊 Development Checklist

Before committing code:

- [ ] Code builds without errors (`npm run build`)
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] Component renders without console warnings
- [ ] Tested on mobile and desktop
- [ ] Handles loading states (shows Skeleton)
- [ ] Handles error states (shows Alert/Toast)
- [ ] Props are typed (using interfaces)
- [ ] Comments explain complex logic
- [ ] No hardcoded values (use data from hooks)

---

## 🚀 Build & Deploy Checklist

Before deploying to production:

- [ ] All tests pass
- [ ] Build completes successfully
- [ ] No console errors in production build
- [ ] Performance is acceptable
- [ ] Mobile layout is responsive
- [ ] Dark mode works correctly
- [ ] All links are working
- [ ] No missing images or assets
- [ ] Environment variables are set
- [ ] Analytics/tracking is correct

---

## 🎓 Learning Path

**New to React?**
1. Start with [00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md)
2. Understand [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)
3. Read about [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)

**New to this codebase?**
1. Read [03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)
2. Follow [Workflow 1](#workflow-1-adding-a-new-movie)
3. Follow [Workflow 3](#workflow-3-adding-a-new-component)

**Want to build a feature?**
1. Check [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md) for similar pages
2. Read [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md) for data needs
3. Follow [Workflow 4](#workflow-4-adding-a-new-page--route)

**Want to understand the design?**
1. Read [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)
2. Check [03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)
3. Explore component usage in [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)

---

## 💡 Tips & Tricks

### Tip 1: Use Path Alias
```typescript
// Instead of: ../../../components/Button
import Button from "@/components/ui/button";
```

### Tip 2: Check Data Structure
```typescript
// Open browser console and inspect
const { data } = useMovies();
console.log(data[0]); // See Movie object structure
```

### Tip 3: Reuse Components
```typescript
// Don't build from scratch—compose existing components
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Tip 4: Type Everything
```typescript
// Even simple things benefit from types
interface Filters {
  genre?: string;
  year?: number;
  rating?: number;
}

const [filters, setFilters] = useState<Filters>({});
```

### Tip 5: Test on Mobile Early
```bash
# Access from phone on same network
# http://[your-computer-ip]:5173
```

---

## 📞 Need Help?

- **Setup problems?** → [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md)
- **Component questions?** → [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)
- **Data/hooks questions?** → [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)
- **Page/route questions?** → [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)
- **Architecture questions?** → [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)

---

**Happy coding! 🎬** Start with [Workflow 1](#workflow-1-adding-a-new-movie) if you want to jump in immediately.
