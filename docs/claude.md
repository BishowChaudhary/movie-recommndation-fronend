# 🧠 Claude.md - Project Brain & Core Intelligence

This document outlines the core logic, decision patterns, and internal intelligence of the Nepali Cinema project. It serves as a guide for understanding and extending the system's behavior.

---

## 📋 Table of Contents

1. [Core Philosophy](#-core-philosophy)
2. [Data Flow Architecture](#-data-flow-architecture)
3. [Feature Logic & Algorithms](#-feature-logic--algorithms)
4. [State Management Patterns](#-state-management-patterns)
5. [Component Hierarchy & Decision Logic](#-component-hierarchy--decision-logic)
6. [Hook Orchestration](#-hook-orchestration)
7. [Routing & Navigation Logic](#-routing--navigation-logic)
8. [Authentication & User State](#-authentication--user-state)
9. [Performance & Caching Strategy](#--performance--caching-strategy)
10. [Error Handling Approach](#-error-handling-approach)
11. [Extension Points & Customization](#-extension-points--customization)
12. [Testing Strategy](#-testing-strategy)

---

## 🎯 Core Philosophy

### Design Principles
1. **Separation of Concerns**: Data (hooks) ≠ UI (components) ≠ Pages (layouts)
2. **Composition over Inheritance**: Build UI from small, reusable pieces
3. **Type Safety First**: Use TypeScript interfaces for all data structures
4. **Functional Paradigm**: Hooks + functional components, no classes
5. **Accessibility**: Radix UI ensures WCAG compliance
6. **Performance**: Lazy loading, memoization, query caching by default

### Mental Model

```
User Interaction
    ↓
Component Event Handler
    ↓
Hook (useMovies, useUser, etc.)
    ↓
Mock Data / API Call
    ↓
React Query Cache
    ↓
Component Re-render with New Data
    ↓
User Sees Updated UI
```

---

## 🔄 Data Flow Architecture

### The Three-Layer Data Flow

```
┌─────────────────────────────────────────────────────────┐
│ Presentation Layer (Components & Pages)                 │
│ - React components that render UI                       │
│ - Respond to user interactions                          │
│ - Call hooks for data                                   │
└────────────────┬────────────────────────────────────────┘
                 │ Uses hooks
                 ↓
┌─────────────────────────────────────────────────────────┐
│ Logic Layer (Custom Hooks)                              │
│ - useMovies() - Movie data & sorting                    │
│ - useMovie() - Single movie details                     │
│ - useHalls() - Cinema hall information                  │
│ - useUser() - User state & preferences                  │
│ - use-mobile() - Responsive design helpers              │
│ - use-toast() - Notification system                     │
└────────────────┬────────────────────────────────────────┘
                 │ Query/fetch
                 ↓
┌─────────────────────────────────────────────────────────┐
│ Data Layer (Mock Data & React Query)                    │
│ - src/data/movies.ts - 97 movies + 4 halls             │
│ - React Query cache (5 min stale, 10 min cache)        │
│ - localStorage (user preferences)                       │
│ - Future: Real API integration point                    │
└─────────────────────────────────────────────────────────┘
```

### Data Flow Example: Browse Page

1. **User opens /browse**
   - `Browse.tsx` component mounts
   - Calls `useMovies()` hook

2. **Hook executes**
   - Checks React Query cache (is data fresh?)
   - YES → Return cached data (instant)
   - NO → Simulate API delay (400ms) → Return data

3. **Component receives data**
   - Renders `MovieGrid` with movies
   - Attaches click handlers to cards

4. **User clicks filter/sort**
   - Component state changes
   - Calls `useMovies({ sort: "trending", limit: 20 })`
   - Hook re-fetches with new params

5. **Data displayed**
   - Grid re-renders with new movies
   - Smooth UX with loading states

---

## 🎬 Feature Logic & Algorithms

### Feature 1: Movie Search & Filtering

**Algorithm**:
```
INPUT: movies[], searchQuery, filters
OUTPUT: filtered movies[]

1. Start with all movies
2. If searchQuery exists:
   - Filter by title (case-insensitive)
   - Filter by director name
   - Filter by genre
3. If filters exist:
   - Filter by selected genres
   - Filter by rating range
   - Filter by decade range
4. Return filtered movies

TIME: O(n) where n = movie count
SPACE: O(n) for filtered array
```

**Implementation**:
```typescript
const filteredMovies = useMemo(() => {
  if (!allMovies) return [];
  
  return allMovies.filter(movie => {
    const matchesSearch = !searchQuery || 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.director.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesGenre = !selectedGenre || 
      movie.genres.includes(selectedGenre);
    
    const matchesRating = !minRating || 
      movie.rating >= minRating;
    
    return matchesSearch && matchesGenre && matchesRating;
  });
}, [allMovies, searchQuery, selectedGenre, minRating]);
```

**Performance**: Instant (memoized, client-side)

---

### Feature 2: Movie Recommendations

**Algorithm**:
```
INPUT: user watchlist[], user mood preference
OUTPUT: recommended movies[]

1. Find movies in user's watchlist
2. Extract genres from those movies
3. Extract moods from those movies
4. Find all movies matching:
   - User's preferred genres (weighted 60%)
   - User's mood selection (weighted 40%)
   - NOT in user's watchlist (exclude seen)
5. Sort by popularity score
6. Return top 20

LOGIC: Content-based recommendation
```

**Implementation**:
```typescript
const getRecommendations = (user: User, allMovies: Movie[]) => {
  if (!user.watchlist.length) return [];
  
  // Get genres from watched movies
  const watchedMovies = allMovies.filter(m => user.watchlist.includes(m.id));
  const favoriteGenres = Array.from(
    new Set(watchedMovies.flatMap(m => m.genres))
  );
  
  // Score each movie
  const scored = allMovies
    .filter(m => !user.watchlist.includes(m.id))
    .map(m => {
      const genreMatch = m.genres.filter(g => favoriteGenres.includes(g)).length;
      const score = (genreMatch * 0.6) + (m.popularityScore * 0.4);
      return { ...m, score };
    });
  
  // Return top 20
  return scored.sort((a, b) => b.score - a.score).slice(0, 20);
};
```

**Performance**: O(n) where n = movie count, runs once per page load

---

### Feature 3: Mood-Based Discovery

**Algorithm**:
```
INPUT: user selected mood
OUTPUT: movies matching mood[]

1. Define mood-to-genres mapping:
   - "Happy" → Comedy, Musical, Romance
   - "Sad" → Drama, Historical
   - "Thrilling" → Action, Crime, Thriller
   - "Relaxing" → Drama, Documentary
   - "Romantic" → Romance, Drama, Historical
   - "Mysterious" → Thriller, Mystery, Crime

2. Find all movies with matching moods tag
3. Sort by rating (best first)
4. Return all matches

TIME: O(n) where n = movie count
```

**Implementation**:
```typescript
const MOOD_MAPPING = {
  happy: ["Comedy", "Musical", "Romance"],
  sad: ["Drama", "Historical"],
  thrilling: ["Action", "Crime", "Thriller"],
  relaxing: ["Drama", "Documentary"],
  romantic: ["Romance", "Drama", "Historical"],
  mysterious: ["Thriller", "Mystery", "Crime"]
};

const getMoodMovies = (mood: string, movies: Movie[]) => {
  const genres = MOOD_MAPPING[mood.toLowerCase()];
  
  return movies
    .filter(m => m.genres.some(g => genres.includes(g)))
    .sort((a, b) => b.rating - a.rating);
};
```

**Performance**: Instant, ~50-100 results typically

---

### Feature 4: Decade-Based Browsing

**Algorithm**:
```
INPUT: none
OUTPUT: movies grouped by decade

1. Group all movies by decade property
   - 1960s, 1970s, 1980s, 1990s, 2000s, 2010s, 2020s
2. Sort each group by year (newest first)
3. Create tabs for each decade
4. User can switch between tabs

DATA STRUCTURE:
{
  "1960s": [movie1, movie2, ...],
  "1970s": [movie1, movie2, ...],
  ...
}
```

**Implementation**:
```typescript
const moviesByDecade = useMemo(() => {
  const grouped = {};
  
  movies.forEach(movie => {
    const decade = movie.decade;
    if (!grouped[decade]) grouped[decade] = [];
    grouped[decade].push(movie);
  });
  
  // Sort within each decade
  Object.keys(grouped).forEach(decade => {
    grouped[decade].sort((a, b) => b.year - a.year);
  });
  
  return grouped;
}, [movies]);
```

**Performance**: O(n log n) due to sorting

---

## 📊 State Management Patterns

### Pattern 1: Global User State (localStorage)

**Decision**: User preferences stored in localStorage, not cloud

**Reason**:
- No backend authentication needed (mock auth)
- Persists across browser sessions
- Instant access, no API calls
- Perfect for demo/prototype

**Data Structure**:
```typescript
{
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
  watchlist: string[]; // Movie IDs
  watchHistory: string[];
  favorites: string[];
}
```

**Hook Implementation**:
```typescript
const useUser = () => {
  const [user, setUser] = useState<User>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : defaultUser;
  });
  
  // Auto-save to localStorage on change
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);
  
  return { user, setUser, ... };
};
```

---

### Pattern 2: React Query for Data Caching

**Decision**: Use React Query for movie data caching

**Reason**:
- Automatic cache invalidation (5 min stale time)
- Prevent duplicate API calls
- Handle loading/error states
- Easy to migrate to real API

**Configuration**:
```typescript
staleTime: 5 * 60 * 1000,    // 5 minutes
cacheTime: 10 * 60 * 1000,   // 10 minutes
retry: 1,
retryDelay: 1000
```

**Usage Pattern**:
```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['movies', { sort: 'trending' }],
  queryFn: () => fetchMovies({ sort: 'trending' }),
  staleTime: 5 * 60 * 1000
});
```

---

### Pattern 3: Component State for UI

**Decision**: Component-level state for UI interactions

**Reason**:
- Scoped to component, prevents conflicts
- Clear data ownership
- Easy to reason about

**Example**:
```typescript
const [searchQuery, setSearchQuery] = useState("");
const [selectedGenre, setSelectedGenre] = useState(null);
const [sortBy, setSortBy] = useState("rating");

// State only affects this component's UI
```

---

## 🏗️ Component Hierarchy & Decision Logic

### Component Layer 1: Primitives (Radix UI)

**Purpose**: Basic building blocks

**Examples**: Button, Input, Card, Dialog, Dropdown

**Decision Logic**:
- Use when building custom components
- Always wrap with className for styling
- Compose to create higher-level components

---

### Component Layer 2: Feature Components

**Purpose**: Movie-specific logic

**Components**:
- `MovieCard` - Single movie display
- `MovieGrid` - Multiple movies in grid
- `MovieCarousel` - Horizontal scrolling
- `RatingStars` - Star rating display
- `HallCard` - Cinema hall info

**Decision Logic**:
```
Choose component based on:
- MovieCard: Single movie, need watchlist toggle
- MovieGrid: Multiple movies, need filtering/search
- MovieCarousel: Multiple movies, limited space, horizontal scroll
- RatingStars: Display rating 0-5 stars
- HallCard: Cinema hall with showtimes
```

---

### Component Layer 3: Layout Components

**Purpose**: Page structure

**Components**:
- `Layout` - Main wrapper (navbar + content + footer)
- `Navbar` - Top navigation
- `MobileNav` - Mobile hamburger menu
- `Footer` - Page footer

**Decision Logic**:
- Wrap every page with `<Layout>`
- Navbar automatically shows/hides MobileNav based on screen size
- All pages inherit same header/footer

---

### Component Layer 4: Pages

**Purpose**: Route endpoints

**Components**: Home, Browse, MovieDetail, etc.

**Decision Logic**:
```
When creating a new page:
1. Create file in src/pages/
2. Export default component
3. Wrap content with <Layout>
4. Use hooks for data (useMovies, useUser)
5. Add route to App.tsx
6. Add navigation link
```

---

## 🎣 Hook Orchestration

### Hook 1: useMovies() - Main Data Fetcher

**Purpose**: Get filtered/sorted movie list

**Logic**:
```
INPUT: options { limit?, sort?, genre? }
↓
Check cache (is data stale?)
↓
If stale: fetch from src/data/movies.ts
Simulate 400ms network delay
↓
Apply sorting:
  - "trending" → sort by popularityScore
  - "rating" → sort by rating
  - "newest" → sort by year
↓
Apply limit
↓
Return { data, isLoading, error }
```

**Usage Pattern**:
```typescript
const { data: allMovies } = useMovies();
const { data: trending } = useMovies({ sort: 'trending', limit: 10 });
```

---

### Hook 2: useMovie() - Single Movie Fetcher

**Purpose**: Get detailed info for one movie

**Logic**:
```
INPUT: movie id
↓
Check cache
↓
If not cached: fetch from src/data/movies.ts
Find movie by id (O(1) with id lookup)
↓
Simulate 400ms delay
↓
Return { data, isLoading, error }
```

**Usage Pattern**:
```typescript
const { id } = useParams();
const { data: movie } = useMovie(id);
```

---

### Hook 3: useUser() - User State Management

**Purpose**: Handle login/logout, watchlist, favorites

**Logic**:
```
Initialize from localStorage
↓
Provide methods:
  - login(email, password)
  - logout()
  - toggleWatchlist(movieId)
  - addToWatchHistory(movieId)
  - addToFavorites(movieId)
↓
Auto-save to localStorage on change
↓
Return { user, isLoggedIn, ... }
```

**Protected Routes Logic**:
```typescript
if (route === '/recommendations' && !user.isLoggedIn) {
  redirect to /login
}
```

---

### Hook 4: useHalls() - Cinema Hall Fetcher

**Purpose**: Get cinema hall information

**Logic**:
```
INPUT: none
↓
Check cache
↓
Fetch 4 halls from src/data/movies.ts
Return with showtimes
↓
Return { data, isLoading, error }
```

---

### Hook 5: use-mobile() - Responsive Helper

**Purpose**: Detect mobile screen

**Logic**:
```
Monitor window.matchMedia('(max-width: 768px)')
↓
Return boolean: isMobile
↓
Component re-renders on resize
```

**Usage**:
```typescript
const isMobile = useIsMobile();

return (
  <div className={isMobile ? "single-column" : "multi-column"}>
    {/* Responsive layout */}
  </div>
);
```

---

### Hook 6: use-toast() - Notification System

**Purpose**: Show temporary messages to user

**Logic**:
```
Toast severity levels:
- toast.success() - Green, 3 seconds
- toast.error() - Red, 4 seconds
- toast.loading() - Spinner
- toast.promise() - Resolve with async operation
```

**Usage**:
```typescript
toast.success("Added to watchlist!");
toast.error("Something went wrong");
```

---

## 🗺️ Routing & Navigation Logic

### Routing Architecture (Wouter)

**Decision**: Use Wouter instead of React Router

**Reason**:
- Smaller bundle (5KB vs 50KB)
- Simpler API
- Good enough for 12 routes

**Routes Defined**:
```typescript
/                    → Home (featured movies)
/browse              → Browse (grid with filters)
/movie/:id           → Movie details page
/recommendations     → Personalized picks (auth required)
/mood                → Mood picker
/decades             → Movies by era
/halls               → Cinema halls listing
/profile             → User profile (auth required)
/login               → Login form
/register            → Signup form
/onboarding          → First-time setup (3-step)
*                    → 404 Not Found
```

**Navigation Pattern**:
```typescript
const navigate = useLocation()[1]; // From Wouter

// Navigate to movie detail
const handleSelectMovie = (id: string) => {
  navigate(`/movie/${id}`);
};
```

---

## 🔐 Authentication & User State

### Authentication Flow

**Mock Authentication Logic**:
```
User fills login form
↓
Call useUser().login(email, password)
↓
Validate (email format, password length)
↓
Create user object with:
  - Unique id (UUID-like)
  - Email & name
  - Empty watchlist/favorites
  - isLoggedIn = true
↓
Save to localStorage
↓
Redirect to /onboarding (first time)
or /profile (returning user)
```

**Protected Routes**:
```typescript
// In pages that require auth
const { user } = useUser();

useEffect(() => {
  if (!user.isLoggedIn) {
    navigate('/login');
  }
}, [user.isLoggedIn]);
```

---

### User Preferences Management

**Watchlist Logic**:
```
toggleWatchlist(movieId):
  If movieId in watchlist:
    Remove it
    Show "Removed from watchlist"
  Else:
    Add it
    Show "Added to watchlist"
  
  Save to localStorage immediately
```

**Watch History Logic**:
```
When user views movie detail:
  Add movieId to watchHistory (with timestamp)
  Keep last 50 watched movies
  
Load from user.watchHistory on profile page
```

---

## ⚡ Performance & Caching Strategy

### Caching Layers

**Layer 1: React Query Cache**
- 97 movies cached after first fetch
- Stale after 5 minutes
- Invalidated after 10 minutes
- Prevents duplicate API calls

**Layer 2: Component Memoization**
```typescript
const MovieCard = memo(function MovieCard({ movie, onSelect }) {
  return (
    <Card onClick={() => onSelect(movie.id)}>
      {/* Render */}
    </Card>
  );
});

// Re-renders only if movie or onSelect props change
```

**Layer 3: useMemo for Computations**
```typescript
const filteredMovies = useMemo(() => {
  // Expensive filter/sort operation
  return movies.filter(...).sort(...);
}, [movies, filterCriteria]);

// Recalculates only if dependencies change
```

**Layer 4: useCallback for Event Handlers**
```typescript
const handleSelect = useCallback((movieId: string) => {
  navigate(`/movie/${movieId}`);
}, [navigate]);

// Function reference stays same, component doesn't re-render
```

### Loading State Strategy

**Pattern**: Always show skeleton while loading
```typescript
if (isLoading) return <Skeleton count={10} />;
if (error) return <Alert variant="error">Failed to load</Alert>;
return <MovieGrid movies={data} />;
```

**Why**: Better UX than empty screen

---

### Image Loading Strategy

**Decision**: Use lazy loading with fallback

**Implementation**:
```typescript
<img 
  src={movie.posterImage}
  loading="lazy"
  alt={movie.title}
  onError={(e) => {
    e.target.src = '/fallback-poster.png';
  }}
/>
```

---

## ❌ Error Handling Approach

### Error Handling Levels

**Level 1: Hook Level**
```typescript
const { data, error, isLoading } = useQuery({
  queryFn: async () => {
    // fetch logic
    throw new Error("Failed to load");
  },
  retry: 1,
  retryDelay: 1000
});
```

**Level 2: Component Level**
```typescript
if (error) {
  return (
    <Alert>
      <AlertTitle>Failed to Load Movies</AlertTitle>
      <AlertDescription>
        {error.message || "Please try again later"}
      </AlertDescription>
    </Alert>
  );
}
```

**Level 3: Page Level**
```typescript
try {
  // Page logic
} catch (error) {
  console.error(error);
  toast.error("Something went wrong");
}
```

---

### Error Types & Responses

| Error Type | Cause | Response |
|-----------|-------|----------|
| **Network** | API unreachable | Retry, show offline message |
| **Invalid Data** | Malformed response | Show alert, log error |
| **Auth Error** | Not logged in, token expired | Redirect to /login |
| **Validation** | User input invalid | Show form error |
| **Not Found** | Movie/page doesn't exist | Show 404 page |

---

## 🔧 Extension Points & Customization

### Extension 1: Adding a New Hook

**Steps**:
1. Create `src/hooks/useNewFeature.ts`
2. Export function with consistent pattern:
```typescript
export function useNewFeature(options?: Options) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['newFeature', options],
    queryFn: () => fetchNewFeature(options),
    staleTime: 5 * 60 * 1000
  });
  
  return { data, isLoading, error };
}
```
3. Use in components like other hooks

---

### Extension 2: Adding a New Page

**Steps**:
1. Create `src/pages/NewPage.tsx`
2. Wrap with `<Layout>`
3. Use hooks for data
4. Add route in `src/App.tsx`
5. Add navigation link in `Navbar`

**Template**:
```typescript
import { Layout } from "@/components/layout/Layout";
import { useMovies } from "@/hooks/useMovies";

export default function NewPage() {
  const { data: movies, isLoading } = useMovies();
  
  if (isLoading) return <Skeleton />;
  
  return (
    <Layout>
      <h1>New Page</h1>
      {/* Content */}
    </Layout>
  );
}
```

---

### Extension 3: Integrating Real API

**Current**: Mock data from `src/data/movies.ts`

**To switch to real API**:

1. **Modify useMovies hook**:
```typescript
const queryFn = async () => {
  const response = await fetch('/api/movies');
  if (!response.ok) throw new Error('Failed to fetch');
  return response.json();
};
```

2. **Update Movie type** if API returns different fields

3. **Handle auth** with API tokens

4. **Update error handling** for API-specific errors

---

### Extension 4: Adding New Data Fields

**Example**: Add "duration in minutes" field

1. **Update Movie type** in `src/data/movies.ts`:
```typescript
interface Movie {
  // ... existing fields
  durationMinutes: number; // NEW
}
```

2. **Update all 97 movies** with duration

3. **Update components** that use movies:
```typescript
<div>{movie.durationMinutes} minutes</div>
```

4. **Update hooks** if filtering by duration

---

## 🧪 Testing Strategy

### Testing Approach

**Current**: No automated tests (for rapid prototyping)

**Recommended for production**:

### Unit Tests
```typescript
// Test individual hooks
describe('useMovies', () => {
  it('should return movies sorted by rating', async () => {
    const { result } = renderHook(() => 
      useMovies({ sort: 'rating' })
    );
    
    await waitFor(() => expect(result.current.data).toBeDefined());
    
    const movies = result.current.data;
    for (let i = 0; i < movies.length - 1; i++) {
      expect(movies[i].rating).toBeGreaterThanOrEqual(movies[i+1].rating);
    }
  });
});
```

### Component Tests
```typescript
describe('MovieCard', () => {
  it('should call onSelect when clicked', () => {
    const handleSelect = jest.fn();
    render(
      <MovieCard 
        movie={mockMovie} 
        onSelect={handleSelect} 
      />
    );
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleSelect).toHaveBeenCalledWith(mockMovie.id);
  });
});
```

### Integration Tests
```typescript
describe('Browse Page', () => {
  it('should filter movies by genre', async () => {
    render(<Browse />);
    
    const genreFilter = screen.getByRole('button', { name: /drama/i });
    fireEvent.click(genreFilter);
    
    await waitFor(() => {
      const cards = screen.getAllByTestId('movie-card');
      cards.forEach(card => {
        expect(card.textContent).toMatch(/Drama/);
      });
    });
  });
});
```

---

## 📚 Decision Log

### Decision 1: Mock Data vs Real API
**Chosen**: Mock data in `src/data/movies.ts`

**Reasoning**:
- Faster prototyping
- No backend dependency
- Works offline
- Easy to extend
- Extension point documented for real API

---

### Decision 2: localStorage vs Cloud Auth
**Chosen**: localStorage (client-side auth)

**Reasoning**:
- No backend needed
- Perfect for prototype/demo
- User data persists locally
- Can migrate to API later

---

### Decision 3: React Query vs Context API
**Chosen**: React Query for movie data

**Reasoning**:
- Automatic caching
- Handles stale data
- Prevents duplicate requests
- Better performance
- Easier to understand

---

### Decision 4: Wouter vs React Router
**Chosen**: Wouter (lightweight routing)

**Reasoning**:
- 5KB vs 50KB bundle size
- Sufficient for 12 routes
- Simpler API
- Faster routing

---

### Decision 5: Tailwind CSS v4
**Chosen**: Tailwind CSS v4 with @tailwindcss/vite

**Reasoning**:
- Latest version
- Better performance
- Smaller bundle
- @tailwindcss/vite plugin works with Vite

---

## 🎯 Key Metrics & Constraints

### Performance Targets
- **Page Load**: < 2 seconds
- **Interactive**: < 3 seconds
- **Bundle Size**: < 500KB (gzipped)
- **Movies Load**: 400ms simulated delay

### Data Constraints
- **Movies**: 97 films
- **Halls**: 4 cinema halls
- **Routes**: 12 pages
- **Components**: 57+ components
- **Max Watchlist**: Unlimited (localStorage)

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- iOS Safari 12+
- Android Chrome 80+
- Mobile viewport: 375px minimum

---

## 🔮 Future Considerations

### Potential Enhancements

1. **Real Backend API**
   - Replace mock data with REST/GraphQL API
   - Implement JWT authentication
   - Add database (PostgreSQL, MongoDB)

2. **Advanced Recommendations**
   - Machine learning-based suggestions
   - Collaborative filtering
   - A/B testing recommendation algorithms

3. **Social Features**
   - User reviews and ratings
   - Comments on movies
   - Follow friends
   - Share watchlists

4. **Video Streaming**
   - Integrate video player
   - Stream full movies
   - Watch resume feature
   - Multi-device synchronization

5. **Payment Integration**
   - Subscription plans
   - PPV for new releases
   - Stripe/PayPal integration

6. **Analytics**
   - User behavior tracking
   - Popular content analysis
   - Recommendation effectiveness metrics

---

## 🎓 For New Developers

**Read in this order**:
1. This document (understanding the "brain")
2. [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)
3. [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)
4. [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)

**Then start coding**:
- Follow [07-GETTING-STARTED.md](07-GETTING-STARTED.md) workflows
- Make small changes (add 1 movie, modify 1 component)
- Understand before extending

---

## 📞 Quick Reference

| Question | Answer |
|----------|--------|
| Where's the movie data? | `src/data/movies.ts` |
| How do I fetch movies? | Use `useMovies()` hook |
| How do I add a route? | Add to `src/App.tsx` Switch |
| How do I create a component? | Use Radix UI primitives in `src/components/` |
| How do I handle user data? | Use `useUser()` hook |
| Where's the styling? | Tailwind CSS classes in JSX |
| How do I show a notification? | Use `toast.success()` from sonner |
| How do I make it responsive? | Use `useIsMobile()` and Tailwind md: prefix |

---

**This document is the "brain" of the project. Understand this, and you understand everything.** 🧠✨

---

**Last Updated**: April 2026 | **Status**: Core Logic Documented | **Next**: Real API Integration
