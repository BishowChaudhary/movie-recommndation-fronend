# Project Structure - Detailed Folder & File Reference

## 📂 Complete Folder Tree

```
nepali-cinema/ (Project Root)
│
├── docs/                                  # 📚 DOCUMENTATION
│   ├── 00-PROJECT-OVERVIEW.md            # Project summary
│   ├── 01-ARCHITECTURE-GUIDE.md          # System design patterns
│   ├── 02-SETUP-GUIDE.md                 # Installation & config
│   ├── 03-PROJECT-STRUCTURE.md           # This file
│   ├── 04-COMPONENTS-GUIDE.md            # Component APIs
│   ├── 05-HOOKS-DATA-API.md              # Hooks & data types
│   ├── 06-PAGES-ROUTING.md               # Routes & pages
│   ├── 07-GETTING-STARTED.md             # Quick workflows
│   └── README.md                         # Docs index
│
├── src/                                  # 💻 SOURCE CODE
│   │
│   ├── components/                       # React Components
│   │   ├── ui/                          # ✨ UI PRIMITIVES (50+)
│   │   │   ├── accordion.tsx            # Collapsible sections
│   │   │   ├── alert-dialog.tsx         # Modal dialogs
│   │   │   ├── alert.tsx                # Alert messages
│   │   │   ├── avatar.tsx               # User avatars
│   │   │   ├── badge.tsx                # Small labels
│   │   │   ├── breadcrumb.tsx           # Navigation breadcrumbs
│   │   │   ├── button.tsx               # Standard buttons
│   │   │   ├── button-group.tsx         # Grouped buttons
│   │   │   ├── card.tsx                 # Card containers
│   │   │   ├── carousel.tsx             # Image carousels
│   │   │   ├── checkbox.tsx             # Checkboxes
│   │   │   ├── collapsible.tsx          # Expandable sections
│   │   │   ├── command.tsx              # Command palettes
│   │   │   ├── context-menu.tsx         # Right-click menus
│   │   │   ├── dialog.tsx               # Modal dialogs
│   │   │   ├── dropdown-menu.tsx        # Dropdown menus
│   │   │   ├── form.tsx                 # Form wrapper
│   │   │   ├── hover-card.tsx           # Hover popups
│   │   │   ├── input.tsx                # Text inputs
│   │   │   ├── input-group.tsx          # Input + icon/button
│   │   │   ├── input-otp.tsx            # OTP input
│   │   │   ├── label.tsx                # Form labels
│   │   │   ├── pagination.tsx           # Page navigation
│   │   │   ├── popover.tsx              # Popover menus
│   │   │   ├── progress.tsx             # Progress bars
│   │   │   ├── radio-group.tsx          # Radio buttons
│   │   │   ├── scroll-area.tsx          # Custom scrollbars
│   │   │   ├── select.tsx               # Dropdown selects
│   │   │   ├── separator.tsx            # Dividers
│   │   │   ├── sheet.tsx                # Slide-out panels
│   │   │   ├── sidebar.tsx              # Sidebar navigation
│   │   │   ├── skeleton.tsx             # Loading placeholders
│   │   │   ├── slider.tsx               # Range sliders
│   │   │   ├── spinner.tsx              # Loading spinner
│   │   │   ├── switch.tsx               # Toggle switches
│   │   │   ├── table.tsx                # Data tables
│   │   │   ├── tabs.tsx                 # Tab panels
│   │   │   ├── textarea.tsx             # Multi-line inputs
│   │   │   ├── toast.tsx                # Toast notifications
│   │   │   ├── toaster.tsx              # Toast container
│   │   │   ├── toggle.tsx               # Toggle buttons
│   │   │   ├── toggle-group.tsx         # Button groups
│   │   │   ├── tooltip.tsx              # Hover tooltips
│   │   │   └── [additional UI components]
│   │   │
│   │   ├── movies/                      # 🎬 MOVIE COMPONENTS
│   │   │   ├── MovieCard.tsx            # Individual movie card
│   │   │   ├── MovieCarousel.tsx        # Movie carousel/slider
│   │   │   ├── MovieGrid.tsx            # Movie grid display
│   │   │   └── RatingStars.tsx          # Star rating display
│   │   │
│   │   ├── halls/                       # 🎪 CINEMA HALL COMPONENTS
│   │   │   └── HallCard.tsx             # Individual hall card
│   │   │
│   │   └── layout/                      # 📐 LAYOUT COMPONENTS
│   │       ├── Layout.tsx               # Main page layout wrapper
│   │       ├── Navbar.tsx               # Top navigation bar
│   │       ├── MobileNav.tsx            # Mobile navigation menu
│   │       └── Footer.tsx               # Page footer
│   │
│   ├── pages/                           # 📄 PAGE COMPONENTS (12 Pages)
│   │   ├── Home.tsx                    # Landing page (/)
│   │   ├── Browse.tsx                  # Movie browse (/browse)
│   │   ├── MovieDetail.tsx             # Movie details (/movie/:id)
│   │   ├── Recommendations.tsx         # Recommendations (/recommendations)
│   │   ├── MoodPicker.tsx              # Mood filter (/mood)
│   │   ├── Decades.tsx                 # Decade browser (/decades)
│   │   ├── Halls.tsx                   # Cinema halls (/halls)
│   │   ├── Profile.tsx                 # User profile (/profile)
│   │   ├── Login.tsx                   # Login page (/login)
│   │   ├── Register.tsx                # Registration (/register)
│   │   ├── Onboarding.tsx              # First-time intro (/onboarding)
│   │   └── not-found.tsx               # 404 page (*)
│   │
│   ├── hooks/                           # 🎣 CUSTOM REACT HOOKS (4 Hooks)
│   │   ├── useMovies.ts                # Fetch & filter movies
│   │   ├── useUser.ts                  # User state management
│   │   ├── use-mobile.tsx              # Mobile breakpoint detection
│   │   └── use-toast.ts                # Toast notifications
│   │
│   ├── data/                            # 📊 MOCK DATA
│   │   └── movies.ts                   # 97 movies + 4 cinema halls
│   │                                   # Types: Movie, Hall
│   │                                   # Exports: MOVIES[], HALLS[]
│   │
│   ├── lib/                             # 🔧 UTILITIES
│   │   └── utils.ts                    # Helper functions (cn, etc.)
│   │
│   ├── assets/                          # 🖼️ STATIC ASSETS
│   │   ├── posters/                    # Movie poster images (9 images)
│   │   │   ├── vintage-romance.png
│   │   │   ├── modern-action.png
│   │   │   ├── village-drama.png
│   │   │   ├── historical-epic.png
│   │   │   ├── indie-kathmandu.png
│   │   │   ├── comedy.png
│   │   │   └── [additional posters]
│   │   │
│   │   └── backdrops/                  # Movie backdrop images (3 images)
│   │       ├── himalayan-epic.png
│   │       ├── kathmandu-night.png
│   │       └── rural-village.png
│   │
│   ├── App.tsx                          # 🎯 MAIN APP
│   │                                   # - Router setup
│   │                                   # - Query client provider
│   │                                   # - Toast provider
│   │
│   ├── main.tsx                         # 🚀 ENTRY POINT
│   │                                   # - React.render()
│   │                                   # - Imports App.tsx
│   │
│   └── index.css                        # 🎨 GLOBAL STYLES
│                                       # - Tailwind imports
│                                       # - Custom global CSS
│
├── public/                              # 🌐 STATIC FILES
│   └── [static assets served as-is]
│
├── dist/                                # 📦 BUILD OUTPUT (Generated)
│   └── public/                          # Production build
│       ├── index.html
│       ├── assets/index-*.js
│       └── assets/index-*.css
│
├── node_modules/                        # 📚 DEPENDENCIES (303 packages)
│   └── [npm packages installed]
│
├── docs/ (symlink or folder)            # 📖 Documentation
│
├── .gitignore                           # Git ignore rules
├── package.json                         # 📋 Project metadata
├── package-lock.json                    # Dependency lock file
├── tsconfig.json                        # TypeScript configuration
├── vite.config.ts                       # Vite build config
├── index.html                           # HTML entry point
└── components.json                      # Radix UI config (optional)
```

---

## 🎯 Root Level Files

### `index.html` — HTML Entry Point
**Purpose**: Single HTML file for SPA

```html
<!DOCTYPE html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nepali Cinema</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `package.json` — Project Metadata & Dependencies
**Purpose**: npm configuration, scripts, dependencies

**Key Sections**:
- `name`: "@workspace/nepali-cinema"
- `version`: "0.0.0"
- `scripts`: dev, build, serve, typecheck
- `devDependencies`: 303 packages (React, Vite, Tailwind, etc.)

### `tsconfig.json` — TypeScript Configuration
**Purpose**: TypeScript compiler options

**Key Settings**:
- `target`: "ES2020"
- `strict`: true
- `paths`: "@/*" → "./src/*"

### `vite.config.ts` — Vite Build Configuration
**Purpose**: Build tool and dev server configuration

**Key Settings**:
- `plugins`: [react, tailwindcss]
- `port`: 5173
- `host`: 0.0.0.0 (network accessible)

### `components.json` — Radix UI Configuration
**Purpose**: Optional Radix component configuration

---

## 📁 Detailed Folder Descriptions

### `src/` — Source Code Root

The entire application source code lives here. Everything is TypeScript (.tsx, .ts files).

### `src/components/` — All React Components

**Organization**: Domain-based with UI primitives separated

#### `src/components/ui/` — UI Primitives (50+ Components)

**Purpose**: Reusable, unstyled building blocks from Radix UI

**Examples**:
- **Form Components**: input, textarea, select, checkbox, radio-group, switch
- **Display Components**: card, badge, alert, tooltip, popover, hover-card
- **Modal Components**: dialog, alert-dialog, drawer, sheet
- **Navigation**: breadcrumb, navigation-menu, pagination, tabs
- **Data Display**: table, carousel, scroll-area, pagination
- **Feedback**: toast, skeleton, progress, spinner
- **Menu/Dropdown**: dropdown-menu, context-menu, command

**Usage**: Imported and used by feature components and pages

#### `src/components/movies/` — Movie-Related Components

| Component | Purpose |
|-----------|---------|
| `MovieCard.tsx` | Single movie card in grid/list with poster, title, rating |
| `MovieCarousel.tsx` | Horizontal slider of multiple movies |
| `MovieGrid.tsx` | Grid layout of movies with filtering |
| `RatingStars.tsx` | Star rating display (e.g., ⭐⭐⭐⭐⭐) |

#### `src/components/halls/` — Cinema Hall Components

| Component | Purpose |
|-----------|---------|
| `HallCard.tsx` | Single cinema hall card with name, location, amenities |

#### `src/components/layout/` — Layout Components

| Component | Purpose |
|-----------|---------|
| `Layout.tsx` | Main page wrapper with navbar, footer, content area |
| `Navbar.tsx` | Top navigation bar with logo, menu, search |
| `MobileNav.tsx` | Mobile hamburger menu (mobile-only) |
| `Footer.tsx` | Page footer with links, copyright, info |

### `src/pages/` — Full-Page Components (12 Pages)

Each page is a complete, routable screen. All pages use the `Layout` component.

| File | Route | Purpose |
|------|-------|---------|
| `Home.tsx` | `/` | Landing page with hero, featured movies, trending carousels |
| `Browse.tsx` | `/browse` | Movie grid with filtering, search, sorting |
| `MovieDetail.tsx` | `/movie/:id` | Single movie details, cast, reviews, showtimes |
| `Recommendations.tsx` | `/recommendations` | Personalized movie recommendations |
| `MoodPicker.tsx` | `/mood` | Select mood → filtered movie list |
| `Decades.tsx` | `/decades` | Movies grouped by decade/era |
| `Halls.tsx` | `/halls` | Cinema hall listings with showtimes |
| `Profile.tsx` | `/profile` | User profile, watchlist, watch history |
| `Login.tsx` | `/login` | User login form |
| `Register.tsx` | `/register` | New user registration form |
| `Onboarding.tsx` | `/onboarding` | First-time user welcome flow |
| `not-found.tsx` | `*` | 404 error page (catch-all) |

### `src/hooks/` — Custom React Hooks (4 Hooks)

**Purpose**: Encapsulate data fetching and state management logic

| Hook | Purpose | Returns |
|------|---------|---------|
| `useMovies()` | Fetch movies with sorting/filtering | `{ data, isLoading, error }` |
| `useMovie(id)` | Fetch single movie by ID | `{ data, isLoading, error }` |
| `useUser()` | User state and functions | `{ user, toggleWatchlist, login, logout }` |
| `use-mobile()` | Detect mobile breakpoint | `boolean` |
| `use-toast()` | Show toast notifications | `{ toast() }` |

### `src/data/` — Mock Data

#### `src/data/movies.ts`

**Exports**:
```typescript
export type Movie = { ... }  // Movie interface (18 properties)
export type Hall = { ... }   // Hall interface (7 properties)
export const MOVIES: Movie[]  // Array of 97 movies
export const HALLS: Hall[]    // Array of 4 cinema halls
```

**Data Structure**:
- **97 Movies** with complete metadata (title, genres, rating, cast, images, etc.)
- **4 Cinema Halls** with showtimes and amenities
- See [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md) for full data types

### `src/lib/` — Utilities

#### `src/lib/utils.ts`

**Common functions**:
- `cn()` — Merge CSS class names (using clsx + tailwind-merge)
- Other utility functions as needed

### `src/assets/` — Static Images

#### `src/assets/posters/` — Movie Posters (9 Images)

Images used for movie cards:
- `vintage-romance.png` (1.3 MB)
- `modern-action.png` (1.9 MB)
- `village-drama.png` (1.7 MB)
- `historical-epic.png` (1.9 MB)
- `indie-kathmandu.png` (1.6 MB)
- `comedy.png` (2.1 MB)
- And more...

#### `src/assets/backdrops/` — Movie Backdrops (3 Images)

Large images used for hero sections:
- `himalayan-epic.png` (1.3 MB)
- `kathmandu-night.png` (1.7 MB)
- `rural-village.png` (1.9 MB)

### `src/App.tsx` — Main Application Component

**Responsibilities**:
1. Set up providers (QueryClientProvider, TooltipProvider)
2. Define all routes with Wouter
3. Render main Router component

**Key Code**:
```typescript
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={basePath}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
```

### `src/main.tsx` — React Entry Point

**Purpose**: Render React app into DOM

```typescript
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `src/index.css` — Global Styles

**Contains**:
- Tailwind CSS imports
- Custom global CSS
- Font declarations
- Root CSS variables

---

## 🔄 Dependency Relationships

```
App.tsx
├── Providers
│   ├── QueryClientProvider (React Query)
│   ├── TooltipProvider (Radix)
│   └── WouterRouter (Routing)
│
└── Router
    ├── Route: Home
    ├── Route: Browse
    ├── Route: MovieDetail
    ├── Route: ... (12 total)
    │
    └── Page Component
        ├── Custom Hooks (useMovies, useUser)
        │   └── data/movies.ts (MOVIES array)
        │
        └── Feature Components
            └── UI Primitives (Radix)
```

---

## 📊 File Statistics

| Metric | Count |
|--------|-------|
| **Total Folders** | 15 (src + subdirectories) |
| **Total Files** | ~150+ |
| **Component Files** | ~70 (50 UI + 7 feature + 12 pages + 1 layout) |
| **Hook Files** | 4 |
| **Data Files** | 1 |
| **Utility Files** | 1 |
| **Asset Files** | 12+ images |
| **Documentation Files** | 8 |
| **Configuration Files** | 4 (tsconfig, vite, package, components) |

---

## 🚀 Key Paths for Development

### To add a new page:
1. Create `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`
3. Link from navigation component

### To add a new hook:
1. Create `src/hooks/useNewFeature.ts`
2. Export custom hook
3. Use in pages/components

### To add a new feature component:
1. Create `src/components/{domain}/NewComponent.tsx`
2. Import UI primitives from `src/components/ui/`
3. Use in pages

### To add a new UI primitive:
1. Copy from Radix UI into `src/components/ui/`
2. Customize if needed
3. Export and use in feature components

---

## 📚 Navigation Tips

- **Want to understand the overall structure?** Read this file (you're here!)
- **Want to know what each file does?** See section above
- **Want component APIs?** See [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)
- **Want custom hooks?** See [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)
- **Want routing info?** See [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)
- **Want to understand architecture?** See [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)

---

**Next**: Read [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md) to learn about all available components! 🎨
