# Architecture Guide - System Design & Patterns

## 🏗️ Overview

Nepali Cinema follows a **component-based, domain-driven architecture** built on React and Vite. This guide explains how the system is organized, how data flows through the application, and the key architectural patterns used throughout.

---

## 📐 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser / User                           │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP Requests
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   Vite Dev Server                            │
│              (localhost:5173)                                │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              React Application (App.tsx)                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Providers Layer (QueryClientProvider, TooltipProvider) │  │
│  │  ┌───────────────────────────────────────────────┐   │  │
│  │  │ Wouter Router (12 Pages)                      │   │  │
│  │  │  ┌─────────────────────────────────────────┐  │   │  │
│  │  │  │ Page Component (e.g., Home, Browse)    │  │   │  │
│  │  │  │  ┌────────────────────────────────────┐ │  │   │  │
│  │  │  │  │ Custom Hooks (useMovies, useUser)  │ │  │   │  │
│  │  │  │  │  ┌──────────────────────────────┐  │ │  │   │  │
│  │  │  │  │  │ Feature Components          │  │ │  │   │  │
│  │  │  │  │  │ (MovieGrid, MovieCarousel)  │  │ │  │   │  │
│  │  │  │  │  │  ┌────────────────────────┐ │  │ │  │   │  │
│  │  │  │  │  │  │ UI Primitives (Radix) │ │  │ │  │   │  │
│  │  │  │  │  │  └────────────────────────┘ │  │ │  │   │  │
│  │  │  │  │  └──────────────────────────────┘  │ │  │   │  │
│  │  │  │  └────────────────────────────────────┘ │  │   │  │
│  │  │  └─────────────────────────────────────────┘  │   │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────┬───────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Mock Data    │  │ React Query  │  │ Theme/State  │
│ (movies.ts)  │  │ (caching)    │  │ (localStorage)│
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 🧱 Component Architecture

### Layered Component Organization

Components are organized in **4 layers**, from most reusable to most specific:

#### Layer 1: UI Primitives (`src/components/ui/`)
**Purpose**: Reusable, unstyled building blocks
- 50+ Radix UI primitive components
- Examples: Button, Card, Dialog, Input, Select, Toast, Tabs, Table
- **No business logic**, purely presentational
- Props: Basic HTML attributes + styling
- **Used by**: Feature Components & Pages

```typescript
// Example: Button component
import { Button } from "@/components/ui/button";

<Button variant="outline" size="lg">Click me</Button>
```

#### Layer 2: Feature Components (`src/components/{domain}/`)
**Purpose**: Domain-specific composite components with business logic
- Domains: `movies/`, `halls/`, `layout/`
- Examples: MovieCard, MovieGrid, MovieCarousel, HallCard, Navbar, Footer
- Combine UI primitives + styling + optional logic
- Props: Domain-specific (Movie objects, callbacks)
- **Used by**: Pages

```typescript
// Example: MovieCard component
<MovieCard movie={movie} onAdd={() => toggleWatchlist(movie.id)} />
```

#### Layer 3: Pages (`src/pages/`)
**Purpose**: Full-screen views mapped to routes
- 12 pages (Home, Browse, MovieDetail, Profile, etc.)
- Fetch data via custom hooks
- Compose Feature Components
- Handle page-level logic
- **Used by**: Wouter Router

```typescript
export default function Home() {
  const { data: movies } = useMovies({ sort: "trending", limit: 10 });
  return <Layout><MovieCarousel movies={movies} /></Layout>;
}
```

#### Layer 4: Providers (`src/App.tsx`)
**Purpose**: Global app setup and configuration
- Wrap entire app with providers
- Set up routing, state management, themes
- Handle error boundaries if needed

---

## 🔄 Data Flow Architecture

### Overview: Unidirectional Data Flow

```
Mock Data (movies.ts)
       │
       ▼
Custom Hooks (useMovies, useMovie, useHalls)
       │
       ├─ React Query (caching, deduplication)
       │
       ▼
Feature Components (MovieGrid, MovieCarousel, HallCard)
       │
       ▼
UI Primitives (Button, Card, Badge, etc.)
       │
       ▼
Browser DOM (rendered HTML)
```

### Example: Fetching & Displaying Movies

```typescript
// Step 1: Custom Hook
export function useMovies(options?: { sort?: "trending" | "rating" }) {
  return useQuery({
    queryKey: ["movies", options],
    queryFn: async () => {
      const movies = [...MOVIES].sort(...);
      return movies;
    },
  });
}

// Step 2: Page Component
export default function Home() {
  const { data: trending } = useMovies({ sort: "trending" });
  return <MovieCarousel movies={trending} />;
}

// Step 3: Feature Component
export function MovieCarousel({ movies }: { movies: Movie[] }) {
  return (
    <div className="grid">
      {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
    </div>
  );
}

// Step 4: UI Component
export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Card>
      <img src={movie.posterImage} />
      <h3>{movie.title}</h3>
    </Card>
  );
}
```

---

## 🎯 Key Architectural Patterns

### 1. Custom Hooks Pattern
**Purpose**: Encapsulate data fetching, caching, and state logic

```typescript
// Hook: abstracts data fetching
export function useMovies(options?: SearchOptions) {
  return useQuery({
    queryKey: ["movies", options],
    queryFn: async () => { /* fetch logic */ },
  });
}

// Usage in Component
function MyComponent() {
  const { data, isLoading, error } = useMovies({ sort: "trending" });
  if (isLoading) return <Skeleton />;
  if (error) return <Alert />;
  return <MovieGrid movies={data} />;
}
```

**Benefits**:
- Separates data logic from UI logic
- Reusable across multiple components
- Easy to test
- Easy to replace with real API later

### 2. Composition Pattern
**Purpose**: Build complex UIs from simple, reusable pieces

```typescript
// Combining components
<Layout>
  <Hero movie={featuredMovie} />
  <MovieCarousel title="Trending" movies={trending} />
  <MovieCarousel title="Top Rated" movies={topRated} />
  <Footer />
</Layout>
```

### 3. Conditional Rendering Pattern
**Purpose**: Display different UI based on state

```typescript
const { data, isLoading, error } = useMovies();

// Loading state
if (isLoading) return <Skeleton />;

// Error state
if (error) return <Alert type="error" message="Failed to load" />;

// Success state
return <MovieGrid movies={data} />;
```

### 4. Event Handler Pattern
**Purpose**: Manage user interactions with callbacks

```typescript
function MovieCard({ movie, onSelect }) {
  const handleClick = () => {
    console.log("Clicked movie:", movie.id);
    onSelect(movie.id);
  };
  
  return <div onClick={handleClick}>{movie.title}</div>;
}

// Usage
<MovieCard movie={m} onSelect={(id) => navigate(`/movie/${id}`)} />
```

### 5. Hook Props Pattern
**Purpose**: Accept hooks as props for flexible behavior

```typescript
function MovieGrid({ movies, onMovieSelect }) {
  return (
    <div className="grid">
      {movies.map(movie => (
        <MovieCard 
          key={movie.id} 
          movie={movie}
          onSelect={onMovieSelect}
        />
      ))}
    </div>
  );
}
```

---

## 🔐 State Management Architecture

### State Layers (from global to local)

```
┌─────────────────────────────────────┐
│  Global App State                   │
│  - Theme (dark/light)               │
│  - User (login status)              │
│  - Toast notifications              │
│  [Managed by: Hooks + Context]      │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  Server State                       │
│  - Movies data                      │
│  - Cinema halls data                │
│  [Managed by: React Query]          │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│  Local Component State              │
│  - Form inputs                      │
│  - Toggle states                    │
│  - Modal open/close                 │
│  [Managed by: useState]             │
└─────────────────────────────────────┘
```

### State Management Tools Used

| Tool | Purpose | Used For |
|------|---------|----------|
| **React Query** | Server state sync, caching, refetching | Movies, halls data |
| **useState** | Local component state | Form inputs, toggles, modals |
| **Context (custom hooks)** | Global app state | User, theme, notifications |
| **localStorage** | Persistent client state | User preferences, watchlist |
| **React Hook Form** | Form state management | Login, register forms |

---

## 🛣️ Routing Architecture (Wouter)

### Route Definitions

```typescript
// src/App.tsx
const routes = [
  { path: "/", component: Home },
  { path: "/browse", component: Browse },
  { path: "/movie/:id", component: MovieDetail },
  { path: "/recommendations", component: Recommendations },
  { path: "/mood", component: MoodPicker },
  { path: "/decades", component: Decades },
  { path: "/halls", component: Halls },
  { path: "/profile", component: Profile },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/onboarding", component: Onboarding },
  { path: "*", component: NotFound },
];
```

### Route Parameters

```typescript
// Route: /movie/:id
function MovieDetail() {
  const [params] = useParams<{ id: string }>();
  const { data: movie } = useMovie(params.id);
  return <MovieDetailView movie={movie} />;
}
```

### Programmatic Navigation

```typescript
import { useNavigate } from "wouter";

function MovieCard({ movie }) {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };
  
  return <div onClick={handleClick}>{movie.title}</div>;
}
```

---

## 📦 Code Organization & Naming Conventions

### Folder Structure Principles

```
src/
├── components/          # React components (organized by domain)
│   ├── ui/             # Primitives (copied from Radix)
│   ├── movies/         # Movie-related features
│   ├── halls/          # Hall-related features
│   └── layout/         # Layout & navigation
├── pages/              # Full-page components (1:1 with routes)
├── hooks/              # Custom React hooks
├── data/               # Mock/static data
├── lib/                # Utilities & helpers
├── assets/             # Images, icons, static files
├── App.tsx             # Main component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

### File Naming

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `MovieCard.tsx`, `RatingStars.tsx` |
| Hooks | camelCase with `use` prefix | `useMovies.ts`, `useUser.ts` |
| Pages | PascalCase | `Home.tsx`, `MovieDetail.tsx` |
| Utilities | camelCase | `utils.ts`, `helpers.ts` |
| Data files | camelCase | `movies.ts`, `constants.ts` |

### Props Naming

```typescript
// Avoid
interface MovieCardProps {
  m: Movie;
  onClick: () => void;
}

// Prefer
interface MovieCardProps {
  movie: Movie;
  onSelect: (movieId: string) => void;
}
```

---

## 🎨 Styling Architecture

### Tailwind CSS + Class Variance Authority (CVA)

```typescript
// Using CVA for variants
import { cva } from "class-variance-authority";

const buttonVariants = cva(
  "px-4 py-2 rounded font-medium transition",
  {
    variants: {
      variant: {
        primary: "bg-blue-500 text-white hover:bg-blue-600",
        outline: "border border-gray-300 hover:bg-gray-50",
      },
      size: {
        sm: "text-sm px-2 py-1",
        md: "text-base px-4 py-2",
        lg: "text-lg px-6 py-3",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

// Usage
<button className={buttonVariants({ variant: "outline", size: "lg" })}>
  Click me
</button>
```

### Tailwind Configuration

- **Dark mode**: Class-based (`dark:` prefix)
- **Colors**: Extended from Tailwind defaults
- **Spacing**: Standard Tailwind scale
- **Typography**: Noto Serif Devanagari for Nepali, Inter for English

---

## ⚡ Performance Optimizations

### 1. React Query Caching
```typescript
// Automatic caching prevents redundant API calls
useQuery({
  queryKey: ["movies", options],
  queryFn: fetchMovies,
  staleTime: 5 * 60 * 1000, // 5 minutes
});
```

### 2. Code Splitting (Potential)
```typescript
// Lazy load pages
const Home = lazy(() => import("@/pages/Home"));
const Browse = lazy(() => import("@/pages/Browse"));
```

### 3. Image Optimization
- Use `posterImage` for cards (smaller)
- Use `backdropImage` for hero sections (larger)
- Consider responsive image sizes in future

### 4. Memoization
```typescript
// Prevent unnecessary re-renders
const MovieCard = memo(({ movie, onSelect }: Props) => {
  return <Card>{movie.title}</Card>;
});
```

---

## 🧪 Testing Architecture (Future)

### Suggested Testing Strategy

```
Unit Tests
├── Custom hooks (useMovies, useUser)
├── Utility functions (sorting, filtering)
└── Data transformations

Component Tests
├── UI primitives (Button, Card, etc.)
├── Feature components (MovieCard, MovieGrid)
└── Pages (Home, Browse, etc.)

Integration Tests
├── Page navigation
├── Data fetching + display
└── User interactions

E2E Tests
├── Full user workflows
├── Cross-page navigation
└── Browser compatibility
```

### Tools Recommended
- **Testing Library** — Component testing
- **Vitest** — Fast unit tests
- **Playwright** — E2E testing

---

## 🔌 Extension Points

### How to Extend the Architecture

#### 1. Add a New Page
```typescript
// 1. Create page component
export default function NewPage() {
  return <Layout>...</Layout>;
}

// 2. Add route in App.tsx
<Route path="/new-page" component={NewPage} />

// 3. Link from navigation
<Link href="/new-page">New Page</Link>
```

#### 2. Add a New Hook
```typescript
// 1. Create hook
export function useNewData() {
  return useQuery({
    queryKey: ["newData"],
    queryFn: fetchNewData,
  });
}

// 2. Use in component
const { data } = useNewData();
```

#### 3. Add a New Feature Component
```typescript
// 1. Create component
export function NewFeature({ data }: Props) {
  return <div>...</div>;
}

// 2. Use in page
<NewFeature data={data} />
```

---

## 📊 Architecture Decision Records (ADRs)

### Decision: Why Wouter instead of React Router?
- **Wouter**: 5KB, simpler API, sufficient for 12 pages
- **React Router**: 50KB+, more features, overkill for this app
- **Decision**: Use Wouter for smaller bundle size

### Decision: Why React Query instead of Redux?
- **React Query**: Built for server state, automatic caching
- **Redux**: General-purpose, more boilerplate
- **Decision**: Use React Query for cleaner server state management

### Decision: Why Radix UI instead of Material-UI?
- **Radix**: Headless (more customization), better accessibility
- **Material-UI**: Opinionated, less flexible
- **Decision**: Use Radix for maximum control and customization

---

## 🚀 Deployment Architecture (Future)

### Expected Deployment Flow

```
src/ (TypeScript)
  │
  ▼
Vite Build (tsc + bundling)
  │
  ▼
dist/public/ (HTML, CSS, JS)
  │
  ├─ index.html
  ├─ assets/index-HASH.js
  └─ assets/index-HASH.css
  │
  ▼
Deploy to Static Host (Vercel, Netlify, Railway)
  │
  ▼
Browser (Client-side React app)
```

---

## 📚 Related Documentation

- **[Project Overview](00-PROJECT-OVERVIEW.md)** — Features, tech stack, status
- **[Setup Guide](02-SETUP-GUIDE.md)** — Installation, environment
- **[Project Structure](03-PROJECT-STRUCTURE.md)** — Folder breakdown
- **[Components Guide](04-COMPONENTS-GUIDE.md)** — Component APIs
- **[Hooks & Data](05-HOOKS-DATA-API.md)** — Custom hooks, data types
- **[Pages & Routing](06-PAGES-ROUTING.md)** — Route definitions
- **[Getting Started](07-GETTING-STARTED.md)** — Development workflows

---

## ✅ Key Takeaways

1. **Layered Components**: UI Primitives → Feature Components → Pages
2. **Unidirectional Data Flow**: Mock Data → Hooks → Components → DOM
3. **Custom Hooks**: Encapsulate data logic, reuse across components
4. **React Query**: Manages server state with automatic caching
5. **Wouter**: Lightweight routing for client-side navigation
6. **Composition**: Build complex UIs from simple, reusable pieces
7. **Separation of Concerns**: Business logic (hooks) separate from UI (components)
8. **Extensibility**: Easy to add new pages, hooks, and components

**Architecture Principle**: Simple, scalable, and maintainable by following React best practices.

---

**Next**: Read [Setup Guide](02-SETUP-GUIDE.md) to get the project running locally! 🚀
