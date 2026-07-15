# Hooks & Data API - Custom Hooks and Data Types

## 🎣 Custom Hooks Overview

Nepali Cinema provides **4 custom React hooks** that encapsulate data fetching, state management, and utility logic. These hooks are used throughout pages and components.

---

## 📚 Table of Contents

1. [Data Fetching Hooks](#data-fetching-hooks)
   - useMovies()
   - useMovie()
   - useHalls()

2. [State Management Hooks](#state-management-hooks)
   - useUser()
   - use-mobile()
   - use-toast()

3. [Data Types](#data-types)
   - Movie
   - Hall

4. [Mock Data Structure](#mock-data-structure)

---

## 🎣 DATA FETCHING HOOKS

### `useMovies()` — Fetch & Sort Movies

**Location**: `src/hooks/useMovies.ts`

**Purpose**: Fetch all movies with optional filtering and sorting

**Props**:
```typescript
interface UseMoviesOptions {
  limit?: number;                           // Limit results to N movies
  sort?: "trending" | "rating" | "newest";  // Sort order
}

function useMovies(options?: UseMoviesOptions)
```

**Returns**:
```typescript
{
  data?: Movie[];        // Array of movies
  isLoading: boolean;    // True while fetching
  isError: boolean;      // True if error occurred
  error?: Error;         // Error object if failed
}
```

**Usage Examples**:

```typescript
// Get all movies
const { data: movies, isLoading } = useMovies();

// Get top 10 trending movies
const { data: trending } = useMovies({ 
  sort: "trending", 
  limit: 10 
});

// Get 15 top-rated movies
const { data: topRated } = useMovies({ 
  sort: "rating", 
  limit: 15 
});

// Get 20 newest movies
const { data: newest } = useMovies({ 
  sort: "newest", 
  limit: 20 
});
```

**Implementation Details**:
- Uses React Query for caching and automatic refetching
- Simulates network delay (400ms) for realistic UX
- Sorting happens client-side
- Results are cached with key `["movies", options]`

**In Components**:
```typescript
import { useMovies } from "@/hooks/useMovies";

export default function Home() {
  const { data: trending, isLoading } = useMovies({ sort: "trending", limit: 10 });
  
  if (isLoading) return <Skeleton />;
  if (!trending) return null;
  
  return (
    <div>
      {trending.map(movie => <MovieCard key={movie.id} movie={movie} />)}
    </div>
  );
}
```

---

### `useMovie(id: string)` — Fetch Single Movie

**Location**: `src/hooks/useMovies.ts`

**Purpose**: Fetch a single movie by ID

**Props**:
```typescript
function useMovie(id: string)
```

**Returns**:
```typescript
{
  data?: Movie;       // Single movie object
  isLoading: boolean; // True while fetching
  isError: boolean;   // True if error occurred
  error?: Error;      // Error object
}
```

**Usage Examples**:

```typescript
// In MovieDetail page
export default function MovieDetail() {
  const [params] = useParams<{ id: string }>();
  const { data: movie, isLoading, error } = useMovie(params.id);
  
  if (isLoading) return <Skeleton />;
  if (error) return <Alert>Movie not found</Alert>;
  if (!movie) return null;
  
  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.synopsis}</p>
      <RatingStars rating={movie.rating} votes={movie.votes} />
      {/* More details */}
    </div>
  );
}
```

**Behavior**:
- Only fetches when `id` is provided (enabled: !!id)
- Cached with key `["movie", id]`
- Throws error if movie not found

---

### `useHalls()` — Fetch Cinema Halls

**Location**: `src/hooks/useMovies.ts`

**Purpose**: Fetch all cinema halls

**Props**: None

**Returns**:
```typescript
{
  data?: Hall[];      // Array of halls
  isLoading: boolean; // True while fetching
  isError: boolean;   // True if error
  error?: Error;      // Error object
}
```

**Usage Examples**:

```typescript
import { useHalls } from "@/hooks/useMovies";

export default function Halls() {
  const { data: halls, isLoading } = useHalls();
  
  if (isLoading) return <Skeleton />;
  if (!halls) return null;
  
  return (
    <div className="grid">
      {halls.map(hall => <HallCard key={hall.id} hall={hall} />)}
    </div>
  );
}
```

---

## 🔐 STATE MANAGEMENT HOOKS

### `useUser()` — User State Management

**Location**: `src/hooks/useUser.ts`

**Purpose**: Manage user authentication and preferences

**Returns**:
```typescript
{
  user: {
    id?: string;
    name?: string;
    email?: string;
    watchlist: string[];        // Array of movie IDs
    watchHistory: string[];     // Array of movie IDs
    favorites: string[];        // Array of movie IDs
    isLoggedIn: boolean;
  };
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  toggleWatchlist: (movieId: string) => void;
  addToWatchHistory: (movieId: string) => void;
  addToFavorites: (movieId: string) => void;
}
```

**Usage Examples**:

```typescript
import { useUser } from "@/hooks/useUser";

// Check if logged in
const { user } = useUser();
if (!user.isLoggedIn) {
  return <Navigate to="/login" />;
}

// Add to watchlist
const { toggleWatchlist } = useUser();
const handleAddWatchlist = () => {
  toggleWatchlist(movie.id);
};

// Get watchlist
const { user } = useUser();
const inWatchlist = user.watchlist.includes(movie.id);

// Track watch history
const { addToWatchHistory } = useUser();
useEffect(() => {
  addToWatchHistory(movieId);
}, [movieId]);
```

**Features**:
- Persists to localStorage (watchlist, history, etc.)
- Mock authentication (non-persistent)
- Returns user data that components can use

---

### `use-mobile()` — Mobile Breakpoint Detection

**Location**: `src/hooks/use-mobile.tsx`

**Purpose**: Detect if screen is mobile size

**Returns**: `boolean`
- `true` if screen width < 768px (mobile)
- `false` if screen width >= 768px (tablet/desktop)

**Usage Examples**:

```typescript
import { useIsMobile } from "@/hooks/use-mobile";

export default function ResponsiveComponent() {
  const isMobile = useIsMobile();
  
  return (
    <div>
      {isMobile ? (
        <MobileNav />  // Show mobile menu
      ) : (
        <DesktopNav /> // Show desktop menu
      )}
    </div>
  );
}
```

**Responsive Design Pattern**:
```typescript
// Instead of CSS media queries, use hook for conditional rendering
const isMobile = useIsMobile();

return (
  <Grid columns={isMobile ? 1 : 3}>
    {/* Grid adjusts based on screen size */}
  </Grid>
);
```

---

### `use-toast()` — Toast Notifications

**Location**: `src/hooks/use-toast.ts`

**Purpose**: Show toast notifications to user

**Implementation**: Uses Sonner library

**Usage Examples**:

```typescript
import { toast } from "sonner";

// Success message
toast.success("Added to watchlist!", { 
  description: "Movie saved for later" 
});

// Error message
toast.error("Failed to save", { 
  description: "Try again later" 
});

// Info message
toast.info("Movie updated");

// Loading message
toast.loading("Saving...");

// Promise-based
toast.promise(
  fetchData(),
  {
    loading: 'Loading...',
    success: 'Data loaded!',
    error: 'Failed to load',
  }
);
```

**In Components**:
```typescript
import { toast } from "sonner";

function MovieCard({ movie }) {
  const { toggleWatchlist } = useUser();
  
  const handleAddWatchlist = () => {
    try {
      toggleWatchlist(movie.id);
      toast.success("Added to watchlist!");
    } catch (error) {
      toast.error("Failed to add to watchlist");
    }
  };
  
  return <Button onClick={handleAddWatchlist}>Add</Button>;
}
```

**Toast Options**:
- `description` — Subtitle text
- `duration` — How long to show (ms)
- `position` — "top-left", "top-center", etc.
- `action` — Button to include
- `cancel` — Cancel/dismiss button

---

## 📊 DATA TYPES

All data types are defined in `src/data/movies.ts`

### `Movie` Type

**Definition**:
```typescript
export type Movie = {
  id: string;                          // Unique identifier (m1, m2, etc.)
  
  // Title & Description
  title: string;                       // English title
  titleNepali: string;                 // Nepali title (नेपाली)
  
  // Year & Era
  year: number;                        // Release year (1966-2024)
  decade: string;                      // Decade label ("1960s", "1970s", etc.)
  
  // Media Information
  runtime: number;                     // Duration in minutes
  genres: string[];                    // ["Drama", "Romance", "Thriller"]
  languages: string[];                 // ["Nepali", "English"]
  
  // Descriptions
  synopsis: string;                    // English plot summary
  synopsisNepali: string;              // Nepali plot summary
  
  // Credits
  director: string;                    // Director name
  cast: {                              // Cast array
    name: string;                      // Actor name
    role: string;                      // Character name
  }[];
  
  // Ratings & Engagement
  rating: number;                      // 0-5 stars (e.g., 4.5)
  votes: number;                       // Number of votes (e.g., 12500)
  
  // Images
  posterImage?: string;                // Poster path (src/assets/posters/...)
  backdropImage?: string;              // Backdrop path (src/assets/backdrops/...)
  
  // YouTube
  trailerId: string;                   // YouTube video ID
  
  // Metadata
  moods: string[];                     // ["dramatic", "romantic", "intense"]
  popularityScore: number;             // 0-100 (used for sorting)
};
```

**Example Movie Object**:
```typescript
{
  id: "m1",
  title: "Maitighar",
  titleNepali: "माइतीघर",
  year: 1966,
  decade: "1960s",
  runtime: 103,
  genres: ["Drama", "Romance"],
  languages: ["Nepali"],
  synopsis: "A story of lost love and regret...",
  synopsisNepali: "हराएको प्रेम र खेद को कहानी...",
  director: "Hrishikesh Mukherjee",
  cast: [
    { name: "Rajesh Khanna", role: "Arun" },
    { name: "Sharmila Tagore", role: "Deepa" }
  ],
  rating: 4.7,
  votes: 8234,
  posterImage: "src/assets/posters/vintage-romance.png",
  backdropImage: "src/assets/backdrops/himalayan-epic.png",
  trailerId: "dQw4w9WgXcQ",
  moods: ["romantic", "dramatic"],
  popularityScore: 87
}
```

### `Hall` Type

**Definition**:
```typescript
export type Hall = {
  id: string;                      // Unique identifier (h1, h2, etc.)
  name: string;                    // Hall name
  location: string;                // Location/address
  city: string;                    // City name
  distance: number;                // Distance from user (km)
  screens: number;                 // Number of screens
  amenities: string[];             // ["IMAX", "Dolby", "Parking"]
  
  showtimes: {                     // Showtimes by movie
    movieId: string;               // Reference to Movie.id
    times: string[];               // ["10:00", "13:30", "17:00", "20:15"]
  }[];
};
```

**Example Hall Object**:
```typescript
{
  id: "h1",
  name: "Nepal Multiplex",
  location: "Bhat Bhateni, Kathmandu",
  city: "Kathmandu",
  distance: 2.5,
  screens: 4,
  amenities: ["IMAX", "Dolby Atmos", "Parking", "Food Court"],
  showtimes: [
    {
      movieId: "m1",
      times: ["10:00", "13:30", "17:00", "20:15"]
    },
    {
      movieId: "m2",
      times: ["12:00", "15:30", "19:00", "21:30"]
    }
  ]
}
```

---

## 📁 Mock Data Structure

### Location: `src/data/movies.ts`

**Exports**:
```typescript
export const MOVIES: Movie[] = [
  // 97 movies total...
];

export const HALLS: Hall[] = [
  // 4 cinema halls...
];
```

### Movie Data Composition

| Category | Count | Year Range | Rating Range |
|----------|-------|------------|--------------|
| Original | 7 | Mixed | 4.3-4.8 |
| Trending | 30 | 2023-2024 | 4.2-4.7 |
| Classics | 30 | 1988-1996 | 4.4-4.9 |
| New | 30 | 2024 | 4.2-4.6 |
| **Total** | **97** | **1966-2024** | **4.2-4.9** |

### Cinema Halls

```typescript
HALLS = [
  {
    id: "h1",
    name: "Nepal Multiplex",
    location: "Bhat Bhateni, Kathmandu",
    city: "Kathmandu",
    distance: 2.5,
    screens: 4,
    amenities: ["IMAX", "Dolby Atmos", "Parking", "Food Court"]
  },
  {
    id: "h2",
    name: "Cine Art Hall",
    location: "Naxal, Lalitpur",
    city: "Lalitpur",
    distance: 8.3,
    screens: 2,
    amenities: ["4K Projection", "Recliners", "Parking"]
  },
  {
    id: "h3",
    name: "Tansen Cinema",
    location: "Tansen, Bhaktapur",
    city: "Bhaktapur",
    distance: 15.2,
    screens: 2,
    amenities: ["Standard", "Parking"]
  },
  {
    id: "h4",
    name: "Hill Station Theater",
    location: "Lakeside, Pokhara",
    city: "Pokhara",
    distance: 200,
    screens: 3,
    amenities: ["IMAX", "Premium Seating", "Parking", "Rooftop Café"]
  }
]
```

---

## 🔄 Data Flow Pattern

```
1. Component renders
   ↓
2. Hook called (useMovies, useMovie, useHalls)
   ↓
3. React Query checks cache
   ├─ If cached: return cached data
   └─ If not cached: fetch from data source
   ↓
4. Data returned from hook
   ├─ data: Movie[] or Movie
   ├─ isLoading: boolean
   └─ error?: Error
   ↓
5. Component renders based on state
   ├─ If loading: show Skeleton
   ├─ If error: show Alert
   └─ If success: show MovieCard/MovieGrid
```

---

## 🔌 Integrating External Data

To replace mock data with real API:

### Option 1: Simple API Call

```typescript
// In useMovies.ts
export function useMovies(options?: UseMoviesOptions) {
  return useQuery({
    queryKey: ["movies", options],
    queryFn: async () => {
      // Replace mock data fetch with real API call
      const response = await fetch(`/api/movies?sort=${options.sort}`);
      return response.json();
    },
  });
}
```

### Option 2: TMDB API Integration

```typescript
// Fetch from TMDB (requires API key)
const response = await fetch(
  `https://api.themoviedb.org/3/search/movie?query=nepali&api_key=${API_KEY}`
);
const data = await response.json();
```

### Option 3: Backend API

```typescript
// Fetch from custom backend
const response = await fetch(`http://localhost:3000/api/movies`);
const movies = await response.json();
```

**No code changes needed in components!** They consume the hook data the same way.

---

## 💾 Persistence & Caching

### React Query Caching

Movies are cached with:
- **Query Key**: `["movies", options]` or `["movie", id]`
- **Stale Time**: 5 minutes by default
- **Cache Time**: 10 minutes by default

```typescript
// Same query uses cache
const query1 = useMovies({ sort: "trending" });
// ... other code ...
const query2 = useMovies({ sort: "trending" }); // Uses cached data
```

### localStorage Persistence

User data (watchlist, history) persists to localStorage:

```typescript
// In useUser hook
const [user, setUser] = useState(() => {
  const saved = localStorage.getItem("user");
  return saved ? JSON.parse(saved) : defaultUser;
});

// Auto-save on changes
useEffect(() => {
  localStorage.setItem("user", JSON.stringify(user));
}, [user]);
```

---

## 🎯 Common Patterns

### Pattern 1: Fetch & Display List

```typescript
const { data: movies, isLoading, error } = useMovies();

if (isLoading) return <Skeleton />;
if (error) return <Alert>Error loading</Alert>;

return <MovieGrid movies={movies} />;
```

### Pattern 2: Fetch Single Item

```typescript
const [params] = useParams<{ id: string }>();
const { data: movie, isLoading } = useMovie(params.id);

if (isLoading) return <Skeleton />;
if (!movie) return <NotFound />;

return <MovieDetail movie={movie} />;
```

### Pattern 3: Conditional Logic

```typescript
const { user, toggleWatchlist } = useUser();

const handleClick = () => {
  if (!user.isLoggedIn) {
    navigate("/login");
    return;
  }
  toggleWatchlist(movie.id);
};
```

### Pattern 4: Toast Feedback

```typescript
import { toast } from "sonner";

const handleSave = async () => {
  try {
    await saveData();
    toast.success("Saved!");
  } catch (error) {
    toast.error("Failed to save");
  }
};
```

---

## ✅ Best Practices

1. **Use hooks for data fetching** → Not direct fetch in components
2. **Handle loading & error states** → Show skeleton/alert
3. **Cache effectively** → Let React Query manage
4. **Persist user preferences** → Use localStorage
5. **Show feedback** → Use toast for user actions
6. **Type safety** → Use TypeScript for all data

---

## 📚 Related Documentation

- **[Architecture Guide](01-ARCHITECTURE-GUIDE.md)** — How hooks fit in overall design
- **[Components Guide](04-COMPONENTS-GUIDE.md)** — Using components with hooks
- **[Pages & Routing](06-PAGES-ROUTING.md)** — Hook usage in pages
- **[Getting Started](07-GETTING-STARTED.md)** — Quick examples

---

**Next**: Read [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md) to learn about all the pages! 📄
