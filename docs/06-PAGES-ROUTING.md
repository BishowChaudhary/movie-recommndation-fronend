# Pages & Routing - All Routes and Page Descriptions

## 🗺️ Routing Overview

Nepali Cinema uses **Wouter** for lightweight, client-side routing. There are **12 pages** organized by function, all mapped to specific URL routes.

---

## 📋 Route Summary

| Route | Page | Component | Purpose |
|-------|------|-----------|---------|
| `/` | **Home** | Home.tsx | Landing page with featured & trending movies |
| `/browse` | **Browse** | Browse.tsx | Full movie catalog with filters & search |
| `/movie/:id` | **Movie Detail** | MovieDetail.tsx | Individual movie page with details |
| `/recommendations` | **Recommendations** | Recommendations.tsx | Personalized movie suggestions |
| `/mood` | **Mood Picker** | MoodPicker.tsx | Filter movies by mood/emotion |
| `/decades` | **Decades** | Decades.tsx | Browse movies by era/decade |
| `/halls` | **Cinema Halls** | Halls.tsx | Find cinema halls & showtimes |
| `/profile` | **User Profile** | Profile.tsx | User account, watchlist, history |
| `/login` | **Login** | Login.tsx | User authentication login |
| `/register` | **Register** | Register.tsx | New user registration |
| `/onboarding` | **Onboarding** | Onboarding.tsx | First-time user welcome flow |
| `*` | **Not Found** | not-found.tsx | 404 catch-all page |

---

## 🏠 Page Details

### 1. HOME (`/`) — Landing Page

**Component**: `src/pages/Home.tsx`

**Purpose**: 
Welcome users and showcase the best of Nepali Cinema. First impression of the app.

**Features**:
- **Hero Section** — Large featured movie with backdrop
  - Movie title, synopsis, rating
  - "Play Trailer" and "More Info" buttons
  - Eye-catching backdrop image
  
- **Trending Now Carousel** — Top 10 trending movies
  - Scrollable horizontal list
  - Quick access to popular films
  
- **Top Rated Carousel** — Best-rated classic movies
  - Highest-rated films across all time
  - User-approved selections
  
- **New Releases Carousel** — Latest 2024 releases
  - Fresh content for returning users
  - Stay current with new films

**Layout**:
```
┌─────────────────────────────────┐
│        Navigation Bar           │
├─────────────────────────────────┤
│                                 │
│      Hero Movie Section         │
│  (Large backdrop + details)     │
│                                 │
├─────────────────────────────────┤
│ Trending Now →  [Cards...]      │
├─────────────────────────────────┤
│ Top Rated →     [Cards...]      │
├─────────────────────────────────┤
│ New Releases → [Cards...]       │
├─────────────────────────────────┤
│           Footer                │
└─────────────────────────────────┘
```

**Hooks Used**:
```typescript
const { data: trending } = useMovies({ sort: "trending", limit: 10 });
const { data: topRated } = useMovies({ sort: "rating", limit: 10 });
const { data: newest } = useMovies({ sort: "newest", limit: 10 });
```

**Navigation To**:
- `/movie/:id` — Click movie card
- `/browse` — "See All" link

---

### 2. BROWSE (`/browse`) — Movie Catalog

**Component**: `src/pages/Browse.tsx`

**Purpose**: 
Let users explore all 97 movies with advanced filtering and search capabilities.

**Features**:
- **Search Bar** — Full-text search by title
  - Real-time filtering
  - Results as-you-type
  
- **Filter Panel** — Multiple filter options
  - By genre (Drama, Action, Comedy, etc.)
  - By year range
  - By rating (min rating selector)
  
- **Sort Options** — Change movie order
  - Trending (popularity)
  - Top Rated (rating)
  - Newest (year)
  
- **Movie Grid** — Display filtered results
  - Responsive: 1-3 columns based on screen
  - Movie cards with poster, title, rating
  
- **Empty State** — When no results
  - Helpful message
  - Suggestions to adjust filters

**Layout**:
```
┌──────────────────────────────┐
│     Search Bar               │
├──────────────────────────────┤
│ Filters    │  Sort Options   │
│ □ Genre   │ ○ Trending      │
│ □ Year    │ ○ Top Rated     │
│ □ Rating  │ ○ Newest        │
├──────────────────────────────┤
│                              │
│   Movie Grid (Responsive)    │
│  [Card]  [Card]  [Card]      │
│  [Card]  [Card]  [Card]      │
│                              │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { data: movies } = useMovies();
const [filters, setFilters] = useState({});
```

**Navigation To**:
- `/movie/:id` — Click movie

---

### 3. MOVIE DETAIL (`/movie/:id`) — Movie Page

**Component**: `src/pages/MovieDetail.tsx`

**Purpose**: 
Show complete information about a specific movie.

**URL Parameter**: `:id` — Movie ID (e.g., `/movie/m42`)

**Features**:
- **Header Section** — Movie overview
  - Poster image
  - Title (English & Nepali)
  - Year & runtime
  - Genres as badges
  - Star rating & vote count
  
- **Synopsis Section** — Full plot description
  - English version
  - Nepali translation (ने सराज हे सब)
  
- **Cast Section** — Actors & roles
  - Actor name & character
  - Collapsible/accordion view
  
- **Details Section** — Metadata
  - Director, year, duration
  - Languages, genres
  
- **Showtimes Section** — Cinema halls
  - Available at which halls
  - Show times at each hall
  
- **Action Buttons**
  - "Add to Watchlist" — Toggle
  - "Share" — Share movie
  - "Watch Trailer" — Open YouTube
  
- **Related Movies** — Similar movies carousel
  - Same genre
  - Same decade

**Layout**:
```
┌──────────────────────────────┐
│  [ ← Back ]                  │
├──────────────────────────────┤
│ [Poster]  Movie Title        │
│           Year • Runtime     │
│           ⭐ 4.5 (12.5K)      │
├──────────────────────────────┤
│ Synopsis                     │
│ Lorem ipsum dolor sit amet...│
├──────────────────────────────┤
│ Cast (Collapsible)           │
│ • Actor Name as Character    │
├──────────────────────────────┤
│ Showtimes at Halls           │
│ Nepal Multiplex: 10:00, 13:30│
├──────────────────────────────┤
│ Related Movies               │
│ [Card] [Card] [Card]         │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const [params] = useParams<{ id: string }>();
const { data: movie } = useMovie(params.id);
const { toggleWatchlist } = useUser();
```

**Navigation To**:
- Back to previous page
- `/movie/:id` — Click related movie
- `/halls` — Book tickets link

---

### 4. RECOMMENDATIONS (`/recommendations`) — Personalized

**Component**: `src/pages/Recommendations.tsx`

**Purpose**: 
Suggest movies based on user's watch history and preferences.

**Features**:
- **Smart Recommendations** — Based on:
  - Watch history
  - Watchlist items
  - Favorite genres
  - Rated movies
  
- **Recommendation Carousels**
  - "Because you watched X"
  - "You might like" series
  - Trending in your favorite genres
  
- **Fallback** — No history yet?
  - Show trending movies
  - Suggest top-rated classics

**Requirements**: User must be logged in

**Layout**:
```
┌──────────────────────────────┐
│   Personalized for You       │
├──────────────────────────────┤
│ Because you watched 'Maitighar'
│ [Card] [Card] [Card]         │
├──────────────────────────────┤
│ Drama Favorites              │
│ [Card] [Card] [Card]         │
├──────────────────────────────┤
│ Trending Now                 │
│ [Card] [Card] [Card]         │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { user } = useUser();
const { data: movies } = useMovies();
```

**Navigation To**:
- `/movie/:id` — Click movie
- `/login` — If not logged in

---

### 5. MOOD PICKER (`/mood`) — Mood-Based Filter

**Component**: `src/pages/MoodPicker.tsx`

**Purpose**: 
Filter movies by emotional mood or genre vibe.

**Features**:
- **Mood Selection** — Choose one mood:
  - Romantic 💕
  - Intense/Thriller 😨
  - Funny/Comedy 😂
  - Dramatic 😢
  - Epic/Adventure 🗡️
  - Dark/Mysterious 🖤
  
- **Mood Icons** — Visual mood selector
  - Click to select mood
  - Shows selected state
  
- **Filtered Movies** — Movies tagged with mood
  - Grid of matching movies
  - All movies in one grid (not carousels)
  
- **Results** — "X movies match your mood"

**Layout**:
```
┌──────────────────────────────┐
│   What's your mood today?    │
├──────────────────────────────┤
│  💕    😨    😂    😢         │
│ [Romantic] [Thriller] ...    │
├──────────────────────────────┤
│ 24 Romantic movies found     │
│ [Grid of movies]             │
│ [Card] [Card] [Card]         │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { data: movies } = useMovies();
```

**Navigation To**:
- `/movie/:id` — Click movie

---

### 6. DECADES (`/decades`) — Timeline Browser

**Component**: `src/pages/Decades.tsx`

**Purpose**: 
Explore movies organized by decade/era.

**Features**:
- **Decade Tabs** — Selector:
  - 1960s, 1970s, 1980s, 1990s, 2000s, 2010s, 2020s
  - Click to view movies from that era
  
- **Timeline View** — Visual era layout
  - Each decade has its own section
  - Show movies for selected decade
  
- **Movies by Decade** — Carousels
  - Multiple carousels, one per decade
  - Horizontal scroll within each
  
- **Decade Stats** — Info box:
  - "X movies from 1990s"
  - Average rating for era
  - Most popular from that era

**Layout**:
```
┌──────────────────────────────┐
│   Cinema Through the Decades │
├──────────────────────────────┤
│ [1960s] [1970s] [1980s] ...  │
│ Tabs showing eras             │
├──────────────────────────────┤
│ 1990s: Golden Age (30 movies) │
│ Avg Rating: 4.7 ⭐            │
│ [Card] [Card] [Card] →       │
├──────────────────────────────┤
│ 2000s: Modern Era (15 movies) │
│ Avg Rating: 4.4 ⭐            │
│ [Card] [Card] [Card] →       │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { data: movies } = useMovies();
```

**Navigation To**:
- `/movie/:id` — Click movie

---

### 7. HALLS (`/halls`) — Cinema Halls

**Component**: `src/pages/Halls.tsx`

**Purpose**: 
Discover cinema halls and check showtimes.

**Features**:
- **Hall List** — All 4 cinema halls
  - Grid or list view
  - Each hall card shows:
    - Hall name & location
    - Distance from user
    - Number of screens
    - Amenities (IMAX, Dolby, etc.)
    - Currently playing movies
  
- **Map View** (Optional future)
  - Show halls on map
  - Distance calculations
  
- **Showtimes** — Times for each movie
  - Which movies playing
  - Show times at each hall
  - Book ticket button (future)
  
- **Amenities** — Hall features
  - IMAX, Dolby Atmos
  - Parking, Food Court
  - Recliners, Premium seating

**Layout**:
```
┌──────────────────────────────┐
│     Cinema Halls Near You     │
├──────────────────────────────┤
│ [Hall Card - Nepal Multiplex] │
│  Kathmandu • 2.5 km away      │
│  🎬 4 screens • IMAX • Parking│
│  Playing: Maitighar, Tara...  │
│                              │
│ [Hall Card - Cine Art Hall]   │
│  Lalitpur • 8.3 km away       │
│  🎬 2 screens • 4K • Recliners│
│  Playing: Chhakka Panja...    │
│                              │
│ [Hall Card - ...]             │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { data: halls } = useHalls();
```

**Navigation To**:
- `/movie/:id` — Click movie at hall

---

### 8. PROFILE (`/profile`) — User Account

**Component**: `src/pages/Profile.tsx`

**Purpose**: 
Manage user account and viewing preferences.

**Features**:
- **User Info** — Account details
  - Username/email
  - Avatar
  - Account since date
  
- **Watchlist** — Saved movies
  - Movies user wants to watch
  - Grid display
  - Remove/reorder options
  
- **Watch History** — Recently watched
  - List of watched movies
  - Dates watched
  - Remove from history option
  
- **Favorites** — Liked movies
  - User's favorite films
  - Quick access to loved movies
  
- **Account Settings** — Preferences
  - Theme (dark/light)
  - Language (Nepali/English)
  - Notifications
  - Privacy settings
  
- **Logout** — Sign out
  - Clear session
  - Return to home

**Requirements**: Must be logged in

**Layout**:
```
┌──────────────────────────────┐
│       Your Profile           │
├──────────────────────────────┤
│ [Avatar] John Doe            │
│ john@example.com             │
│ Member since Dec 2023        │
├──────────────────────────────┤
│ 📋 Watchlist (8 movies)      │
│ [Card] [Card] [Card]         │
│ View All →                   │
├──────────────────────────────┤
│ 👁️ Watch History (15)        │
│ • Maitighar - Dec 15         │
│ • Tara - Dec 10              │
├──────────────────────────────┤
│ ⭐ Favorites (5)             │
│ [Card] [Card]                │
├──────────────────────────────┤
│ ⚙️ Settings                  │
│ Theme: Dark mode             │
│ Language: Nepali             │
│                              │
│ [Logout Button]              │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { user, logout } = useUser();
```

**Navigation To**:
- `/movie/:id` — Click movie from watchlist
- `/login` — If not logged in

---

### 9. LOGIN (`/login`) — User Authentication

**Component**: `src/pages/Login.tsx`

**Purpose**: 
Existing users sign in to their account.

**Features**:
- **Login Form** — Two fields:
  - Email input
  - Password input
  
- **Remember Me** — Checkbox (optional)
  
- **Submit Button** — "Sign In"
  
- **Error Handling** — Show errors:
  - Invalid email format
  - Incorrect password
  - Account not found
  
- **Links**
  - "Don't have an account?" → /register
  - "Forgot password?" (future)
  
- **Social Login** (Optional future)
  - Sign in with Google
  - Sign in with Facebook

**Layout**:
```
┌──────────────────────────────┐
│       Sign In                │
├──────────────────────────────┤
│                              │
│ Email                        │
│ [         email input        ]│
│                              │
│ Password                     │
│ [         password input     ]│
│                              │
│ [x] Remember me              │
│                              │
│    [Sign In Button]          │
│                              │
│ Don't have account?          │
│ Create one here →            │
│                              │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { login } = useUser();
const navigate = useNavigate();
const { handleSubmit } = useForm();
```

**Navigation After Login**:
- Redirect to `/profile` or previous page

---

### 10. REGISTER (`/register`) — New User Signup

**Component**: `src/pages/Register.tsx`

**Purpose**: 
New users create an account.

**Features**:
- **Registration Form** — Fields:
  - Full name
  - Email address
  - Password (with strength indicator)
  - Confirm password
  
- **Validation**
  - Email format check
  - Password requirements (min 8 chars, uppercase, number)
  - Password match confirmation
  
- **Terms & Conditions** — Checkbox
  - Must accept to register
  - Link to T&C page
  
- **Submit Button** — "Create Account"
  
- **Links**
  - "Already have account?" → /login
  
- **Success** — Show confirmation
  - "Account created! Redirecting..."
  - Go to profile or onboarding

**Layout**:
```
┌──────────────────────────────┐
│      Create Account          │
├──────────────────────────────┤
│ Full Name                    │
│ [         name input        ]│
│                              │
│ Email                        │
│ [         email input       ]│
│                              │
│ Password                     │
│ [         password input    ]│
│ Strength: Weak ▮▮▯▯▯         │
│                              │
│ Confirm Password             │
│ [         password input    ]│
│                              │
│ [x] I agree to Terms & Cond. │
│                              │
│  [Create Account Button]     │
│                              │
│ Already have account?        │
│ Sign in here →               │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { login } = useUser();
const navigate = useNavigate();
const { register, watch } = useForm();
```

**Navigation After Registration**:
- → `/onboarding` (first-time flow)
- → `/profile` (after onboarding)

---

### 11. ONBOARDING (`/onboarding`) — First-Time Setup

**Component**: `src/pages/Onboarding.tsx`

**Purpose**: 
Welcome new users and set up preferences.

**Features**:
- **Welcome Message** — Greeting
  - "Welcome to Nepali Cinema!"
  - Brief intro about app
  
- **Step 1: Choose Genres** — Favorite genres
  - Multiple checkboxes
  - Helps with recommendations
  
- **Step 2: Select Preferred Hall** — Local cinema
  - Radio button selection
  - Used for showtime recommendations
  
- **Step 3: Theme Preference** — Dark/light mode
  - Visual previews
  - Choose preferred theme
  
- **Step 4: Notifications** — Alert settings
  - Toggle notifications on/off
  - Email preferences
  
- **Finish** — Complete setup
  - Redirect to home or profile
  - Option to skip steps

**Layout**:
```
┌──────────────────────────────┐
│  Welcome to Nepali Cinema!   │
│                              │
│  Step 1 of 4: Favorite      │
│  Genres                      │
│                              │
│  [x] Drama    [ ] Comedy     │
│  [x] Romance  [ ] Action     │
│  [x] Thriller [ ] Epic       │
│                              │
│       [Next] [Skip All]      │
└──────────────────────────────┘
```

**Hooks Used**:
```typescript
const { user } = useUser();
const navigate = useNavigate();
const [step, setStep] = useState(1);
```

**Navigation After Onboarding**:
- → `/` (Home)
- → `/profile` (View account)

---

### 12. NOT FOUND (`*`) — 404 Page

**Component**: `src/pages/not-found.tsx`

**Purpose**: 
Catch all invalid routes and show helpful error page.

**Features**:
- **Error Message** — "Page Not Found"
  
- **Illustration** — 404 graphic
  
- **Suggestions** — Helpful links:
  - "Go back home" → `/`
  - "Browse movies" → `/browse`
  - "View halls" → `/halls`
  
- **Search** — Quick search box
  - Find movie by title

**Layout**:
```
┌──────────────────────────────┐
│         404                  │
│                              │
│  Page Not Found              │
│  The page you're looking for │
│  doesn't exist.              │
│                              │
│  Suggested Pages:            │
│  • Home                      │
│  • Browse Movies             │
│  • Cinema Halls              │
│                              │
│  [Search Box]                │
│  [Go Home Button]            │
└──────────────────────────────┘
```

**Route Matching**: Catch-all route `*` at end of route list

---

## 🔄 Navigation Graph

```
        [Home /]
        ↙      ↘
    [Browse]   [Recommendations]
      ↓           ↓
    [Movie /:id] ←←
      ↙
    [Hall /halls]


    [Mood /mood] → [Browse filtered movies] → [Movie detail]


    [Decades /decades] → [Browse by decade] → [Movie detail]


[Login] ↔ [Register]
    ↓         ↓
[Onboarding] (first-time users)
    ↓
[Profile] ← [Home/Browse/Movie]


[* NotFound] ← All invalid routes
```

---

## 🔐 Authentication Flow

```
Unauthenticated User
├─ Can view: Home, Browse, Movie Detail, Halls, Mood, Decades
├─ Cannot view: Profile, Recommendations
└─ Can navigate: Login, Register, Onboarding

Login / Register
     ↓
[Onboarding] (first-time)
     ↓
Authenticated User
├─ All pages available
├─ Personalized: Profile, Recommendations
└─ Can logout (return to unauthenticated)
```

---

## 🛣️ Common Navigation Patterns

### Pattern 1: Browse → Detail
```
Home [Browse button]
  → Browse (/browse)
    → [Click movie card]
      → Movie Detail (/movie/m42)
```

### Pattern 2: Mood → Detail
```
Home
  → Mood Picker (/mood)
    → [Select mood]
      → Filtered results
        → [Click movie card]
          → Movie Detail (/movie/m42)
```

### Pattern 3: Profile Workflow
```
Home
  → Login (/login)
    → [Enter credentials]
      → Onboarding (/onboarding)
        → [Setup preferences]
          → Home (redirected)
            → Profile (/profile)
              → [View watchlist]
                → Movie Detail (from watchlist)
```

---

## 📊 Route Metadata

```typescript
const routes = [
  { path: "/", component: Home, public: true, title: "Home" },
  { path: "/browse", component: Browse, public: true, title: "Browse" },
  { path: "/movie/:id", component: MovieDetail, public: true, title: "Movie" },
  { path: "/recommendations", component: Recommendations, private: true },
  { path: "/mood", component: MoodPicker, public: true, title: "By Mood" },
  { path: "/decades", component: Decades, public: true, title: "By Decade" },
  { path: "/halls", component: Halls, public: true, title: "Halls" },
  { path: "/profile", component: Profile, private: true, title: "Profile" },
  { path: "/login", component: Login, public: true, title: "Login" },
  { path: "/register", component: Register, public: true, title: "Register" },
  { path: "/onboarding", component: Onboarding, public: true, title: "Setup" },
  { path: "*", component: NotFound, title: "Not Found" },
];
```

---

## 🎯 Page Features Matrix

| Feature | Home | Browse | Detail | Mood | Hall | Profile |
|---------|------|--------|--------|------|------|---------|
| Search | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Filters | ✗ | ✓ | ✗ | ✓ | ✗ | ✗ |
| Watchlist Toggle | ✗ | ✓ | ✓ | ✓ | ✗ | ✓ |
| Share | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Carousels | ✓ | ✗ | ✓ | ✗ | ✗ | ✓ |
| Showtimes | ✗ | ✗ | ✓ | ✗ | ✓ | ✗ |
| Personalization | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ |

---

## 📚 Related Documentation

- **[Architecture Guide](01-ARCHITECTURE-GUIDE.md)** — Routing architecture
- **[Components Guide](04-COMPONENTS-GUIDE.md)** — Components used in pages
- **[Hooks & Data](05-HOOKS-DATA-API.md)** — Data fetching in pages
- **[Getting Started](07-GETTING-STARTED.md)** — Common page workflows

---

**Next**: Read [07-GETTING-STARTED.md](07-GETTING-STARTED.md) for common development tasks! 🚀
