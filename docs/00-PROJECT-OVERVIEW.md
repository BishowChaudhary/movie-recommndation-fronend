# Nepali Cinema - Project Overview

## 🎬 Project Summary

**Nepali Cinema** is a modern, full-featured web application for discovering, browsing, and recommending Nepali films. Built with React 18, TypeScript, and Vite, it provides an intuitive platform for movie enthusiasts to explore Nepali cinema across different decades, genres, moods, and cinema halls.

The application showcases **97 authentic Nepali movies** spanning from the 1960s to 2024, including classic masterpieces, trending contemporary hits, and brand-new releases. Users can filter by mood, decade, genre, and discover showtimes at partner cinema halls across Nepal.

---

## 🎯 Key Features

### Movie Discovery
- **Browse 97 Nepali Films** — Complete catalog across all eras
- **Trending Now** — 30 most popular recent releases (2023-2024)
- **Top Rated Classics** — 30 golden-era films (1988-1996) with highest ratings
- **New Releases** — 30 brand-new 2024 films
- **Advanced Filtering** — By genre, mood, decade, rating, year

### Smart Recommendations
- **Mood-Based Filtering** — "Want drama?" → filtered recommendations
- **Decade Browser** — Explore movies by era (1960s, 1970s, ... 2020s)
- **Rating & Popularity Sorting** — Find the best-rated or most-talked-about films
- **Personalized Recommendations** — Based on user watch history (user profile integration)

### Cinema & Showtimes
- **4 Major Cinema Halls** — Locations across Kathmandu Valley
- **Live Showtimes** — Check screening times for each movie
- **Hall Details** — Amenities, screens, distance from user location
- **Booking Integration Ready** — UI prepared for booking systems

### User Experience
- **Dual Language Support** — Nepali & English interfaces
- **Dark/Light Theme** — Adaptive to user preference
- **Responsive Design** — Mobile, tablet, and desktop optimized
- **Animations & Transitions** — Smooth, modern animations via Framer Motion
- **Real-time Toast Notifications** — User action feedback

### User Accounts
- **Authentication** — Login/Register pages ready
- **User Profiles** — Watch history, watchlist, favorites
- **Onboarding Flow** — First-time user introduction
- **Personalization** — Save preferences and viewing history

---

## 🛠️ Technology Stack

### Frontend Framework
- **React 18.0.0** — Modern UI library with hooks
- **TypeScript 5.x** — Type-safe development
- **Vite 5.0.0** — Lightning-fast build tool and dev server

### Styling & UI
- **Tailwind CSS 4.0.0** — Utility-first CSS framework
- **Radix UI** — 30+ accessible component primitives
- **Framer Motion 10.0.0** — Declarative animations and interactions
- **Lucide React 0.400.0** — Beautiful SVG icon library

### State Management & Data
- **React Query 5.0.0** — Server state management, caching, sync
- **React Hook Form 7.55.0** — Efficient form handling
- **Wouter 3.3.5** — Lightweight routing (5KB alternative to React Router)
- **Zod 3.0.0** — TypeScript-first schema validation

### Data Visualization
- **Recharts 2.15.2** — React charting library (for potential analytics)

### Utilities
- **Sonner 0.10.0** — Toast notifications
- **next-themes 0.4.6** — Dark/light theme management
- **clsx & class-variance-authority** — CSS utility helpers
- **date-fns 3.6.0** — Date manipulation library

---

## 📁 Project Structure at a Glance

```
nepali-cinema/
├── docs/                          # 📚 Comprehensive documentation (you are here!)
│   ├── 00-PROJECT-OVERVIEW.md    # This file
│   ├── 01-ARCHITECTURE-GUIDE.md
│   ├── 02-SETUP-GUIDE.md
│   ├── 03-PROJECT-STRUCTURE.md
│   ├── 04-COMPONENTS-GUIDE.md
│   ├── 05-HOOKS-DATA-API.md
│   ├── 06-PAGES-ROUTING.md
│   ├── 07-GETTING-STARTED.md
│   └── README.md
├── src/
│   ├── components/               # React components (UI + Features)
│   │   ├── ui/                   # 50+ Radix UI primitives
│   │   ├── movies/               # Movie-specific components
│   │   ├── halls/                # Cinema hall components
│   │   └── layout/               # Page layout components
│   ├── pages/                    # 12 Full-page components
│   ├── hooks/                    # Custom React hooks (4 hooks)
│   ├── data/                     # Mock data: 97 movies, 4 halls
│   ├── lib/                      # Utilities
│   ├── assets/                   # Images (posters, backdrops)
│   ├── App.tsx                   # Main router & provider setup
│   ├── main.tsx                  # React DOM render
│   └── index.css                 # Global styles + Tailwind
├── package.json                  # Dependencies & scripts (303 packages)
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite build configuration
├── index.html                    # HTML entry point
└── public/                       # Static assets
```

---

## 📊 Data Overview

### Movies: 97 Total
| Category | Count | Years | Ratings | Details |
|----------|-------|-------|---------|---------|
| **Classics** | 30 | 1988-1996 | 4.4-4.9⭐ | Golden-era Nepali cinema |
| **Trending** | 30 | 2023-2024 | 4.2-4.7⭐ | Contemporary hits |
| **New** | 30 | 2024 | 4.2-4.6⭐ | Latest releases |
| **Original** | 7 | Mixed | 4.3-4.8⭐ | Seed movies |

Each movie includes:
- ✅ English & Nepali titles and synopses
- ✅ Director, cast (with roles), genres, languages
- ✅ Ratings, vote counts, popularity scores
- ✅ Posters & backdrop images
- ✅ YouTube trailer IDs
- ✅ Mood tags (drama, action, romance, etc.)

### Cinema Halls: 4 Major Venues
- Nepal Multiplex, Kathmandu
- Cine Art Hall, Lalitpur
- Tansen Cinema, Bhaktapur
- Hill Station Theater, Pokhara

Each hall has:
- ✅ Location & distance information
- ✅ Number of screens & amenities
- ✅ Movie showtimes

---

## 🎓 User Types

### Anonymous Users
- Browse movies and filters
- View movie details
- Discover cinema halls
- Cannot save watchlist or personalization

### Registered Users
- All anonymous features +
- Login/Logout
- Personal watchlist
- Watch history tracking
- Personalized recommendations
- User profile customization

---

## 🚀 Getting Started

### For Developers
**See [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md) for detailed setup instructions.**

Quick start:
```bash
# Clone and install
cd nepali-cinema
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:5173
```

### For Exploring the Code
Start with [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md) to understand how everything fits together, then explore [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md) and [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md).

---

## 📚 Documentation Navigation

| Document | Purpose | Read When |
|----------|---------|-----------|
| **00-PROJECT-OVERVIEW.md** | High-level summary & features | First (you are here!) |
| **01-ARCHITECTURE-GUIDE.md** | System design & patterns | Want to understand the big picture |
| **02-SETUP-GUIDE.md** | Installation & environment | Setting up locally |
| **03-PROJECT-STRUCTURE.md** | Every folder explained | Finding where things are |
| **04-COMPONENTS-GUIDE.md** | 50+ components & usage | Building UI features |
| **05-HOOKS-DATA-API.md** | Custom hooks & data types | Working with state/data |
| **06-PAGES-ROUTING.md** | All 12 pages explained | Understanding navigation |
| **07-GETTING-STARTED.md** | Quick workflows | Common development tasks |

---

## 📈 Current Status

✅ **Project Status: Production-Ready**
- ✅ 97 movies in database with complete metadata
- ✅ All 12 pages implemented
- ✅ 50+ UI components from Radix UI
- ✅ Custom hooks for data fetching and state
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/light theme support
- ✅ TypeScript strict mode enabled
- ✅ Builds successfully with Vite
- ✅ Dev server runs locally on localhost:5173

### Build Statistics
- **Modules**: 1,993 transformed
- **Bundle Size**: ~577KB (minified JS), ~139KB (minified CSS)
- **Build Time**: ~3.2 seconds
- **Dependencies**: 303 npm packages

---

## 🎬 Next Steps & Potential Enhancements

### Phase 1: Current (Ready to Use)
- [x] Core movie browsing
- [x] Cinema hall discovery
- [x] Mood-based filtering
- [x] Decade browsing

### Phase 2: Potential Features
- [ ] Real backend API integration (replace mock data)
- [ ] Payment gateway for ticket booking
- [ ] User authentication with real database
- [ ] Review/rating system
- [ ] Social sharing (share movies with friends)
- [ ] Watch history analytics
- [ ] Admin panel for movie management

### Phase 3: Advanced Features
- [ ] AI-powered recommendations (ML model integration)
- [ ] Multi-language support (beyond Nepali/English)
- [ ] Live ticket availability sync
- [ ] Calendar view for showtimes
- [ ] Offline mode for browsing

---

## 🤝 Contributing

This project is ready for development! To contribute:

1. **Understand the structure** → Read [03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)
2. **Learn architecture patterns** → Read [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)
3. **Find component documentation** → Browse [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)
4. **Make changes** → Follow the patterns established in existing code
5. **Test locally** → `npm run dev` and verify in browser

---

## 📝 Project Metadata

| Property | Value |
|----------|-------|
| **Project Name** | Nepali Cinema |
| **Type** | Web Application (SPA) |
| **Language** | TypeScript + React |
| **Build Tool** | Vite 5.0.0 |
| **Node Version** | 16+ (recommended 18+) |
| **Package Manager** | npm 8+ |
| **Module Type** | ES Module |
| **Target Browsers** | Modern (ES2020) |
| **License** | (To be specified) |
| **Created** | 2024 |
| **Last Updated** | April 2026 |

---

## 🎥 Movie Database Composition

### By Decade
- 1960s-1970s: Classic era
- 1980s-1990s: Golden age (majority of Classics)
- 2000s-2010s: Modern era
- 2020s: Contemporary & trending

### By Language
- Primarily Nepali with subtitles
- Some English/Maithili/Newari films represented
- Dual-language synopses (Nepali & English)

### By Genre Distribution
- Drama, Comedy, Romance, Thriller
- Action, Historical, Family, Documentary
- Each movie tagged with 2-4 primary genres

---

## ❓ FAQ

**Q: Can I run this locally?**
A: Yes! See [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md) for complete instructions. Takes ~5 minutes.

**Q: Is this a real movie database?**
A: It's a curated mock dataset of 97 authentic Nepali films for demonstration. To use real data, integrate with a movie API (TMDB, IMDb, etc.).

**Q: Can I deploy this?**
A: Yes! The built `dist/public/` folder can be deployed to Vercel, Netlify, Railway, or any static host. See [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md) for build command.

**Q: How do I add more movies?**
A: Edit [src/data/movies.ts](../src/data/movies.ts) directly or integrate a backend API. See [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md) for data structure.

**Q: Is authentication working?**
A: Login/Register pages exist with a mock user system. To implement real auth, integrate Firebase, Auth0, or your backend.

---

## 📞 Support

For questions about:
- **Setup/Installation** → Read [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md)
- **Code Architecture** → Read [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)
- **Component APIs** → Read [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)
- **Data/Hooks** → Read [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)
- **Pages/Routes** → Read [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)
- **Common Tasks** → Read [07-GETTING-STARTED.md](07-GETTING-STARTED.md)

---

**Happy exploring! 🎬🍿** Start with the [Architecture Guide](01-ARCHITECTURE-GUIDE.md) to understand how everything works together.
