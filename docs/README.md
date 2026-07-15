# 📚 Nepali Cinema Documentation

Welcome to the complete documentation suite for the **Nepali Cinema** web application! This folder contains comprehensive guides covering every aspect of the project.

---

## 🎯 Quick Navigation

### 🧠 Want to Understand the Core Logic?
Start with **[claude.md](claude.md)** — The "brain" of the project explaining all algorithms, decision patterns, and internal intelligence.

### 👋 First Time Here?
Read **[00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md)** — 10 minute read to understand what this project is and why it exists.

### 🏗️ Want to Understand the Architecture?
Read **[01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)** — Learn how components, data, and routing work together.

### 🚀 Ready to Set Up Locally?
Follow **[02-SETUP-GUIDE.md](02-SETUP-GUIDE.md)** — Get the project running on your computer in 5 minutes.

### 📂 Looking for a Specific File?
Check **[03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)** — Complete folder-by-folder breakdown.

### 🎨 Need Component APIs?
Browse **[04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)** — Reference for all 50+ components with examples.

### 🎣 Working with Data & Hooks?
See **[05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)** — Custom hooks, data types, and mock data.

### 🗺️ Understanding Routes & Pages?
Review **[06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)** — All 12 pages explained with routes and features.

### ⚡ Want Quick Workflows?
Follow **[07-GETTING-STARTED.md](07-GETTING-STARTED.md)** — Common development tasks with code examples.

---

## 📖 Documentation Map

```
Project Documentation
├── claude.md
│   └─ Core logic, algorithms, decision patterns, brain of project
│
├── 00-PROJECT-OVERVIEW.md
│   └─ High-level summary, features, tech stack, status
│
├── 01-ARCHITECTURE-GUIDE.md
│   └─ System design, patterns, data flow, component layers
│
├── 02-SETUP-GUIDE.md
│   └─ Installation, npm scripts, environment, troubleshooting
│
├── 03-PROJECT-STRUCTURE.md
│   └─ Folder organization, file locations, purpose of each directory
│
├── 04-COMPONENTS-GUIDE.md
│   └─ 50+ UI primitives + 7 feature components with props & examples
│
├── 05-HOOKS-DATA-API.md
│   └─ useMovies(), useUser(), hooks, data types, mock data
│
├── 06-PAGES-ROUTING.md
│   └─ 12 pages, routes, features, layout, navigation flows
│
├── 07-GETTING-STARTED.md
│   └─ Common workflows, code examples, tips, debugging
│
└── README.md (this file)
    └─ Documentation index & navigation
```

---

## 🎬 What is Nepali Cinema?

**Nepali Cinema** is a modern web application for discovering, browsing, and recommending Nepali films. Built with React 18, TypeScript, and Vite, it showcases 97 authentic Nepali movies spanning from 1960s to 2024.

**Key Features**:
- 🎬 Browse 97 Nepali movies across 3 categories
- 🔍 Search and filter by mood, decade, genre, rating
- 🎫 Discover cinema halls and showtimes
- 👤 User profiles with watchlist and history
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🌙 Dark/light theme support
- 🔐 User authentication & preferences

---

## 🛠️ Tech Stack at a Glance

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI Library | 18.0.0 |
| **TypeScript** | Type Safety | 5.x |
| **Vite** | Build Tool | 5.0.0 |
| **Tailwind CSS** | Styling | 4.0.0 |
| **Radix UI** | Component Primitives | Latest |
| **Wouter** | Routing | 3.3.5 |
| **React Query** | Server State | 5.0.0 |
| **Framer Motion** | Animations | 10.0.0 |

---

## 📋 Document Overview

### Document 0: CLAUDE - BRAIN OF PROJECT
**File**: `claude.md`

**Read this to**: Understand core logic, algorithms, and decision patterns.

**Key Sections**:
- Core philosophy & mental model
- Data flow architecture (3 layers)
- Feature algorithms (search, recommendations, mood, decades)
- State management patterns
- Component hierarchy & decision logic
- Hook orchestration
- Routing & navigation logic
- Authentication & user state
- Performance & caching strategy
- Error handling approach
- Extension points
- Testing strategy
- Decision log (why we chose each technology)

**Time to read**: ~25 minutes

---

### Document 1: PROJECT OVERVIEW
**File**: `00-PROJECT-OVERVIEW.md`

**Read this to**: Understand what the project does, its features, tech stack, and current status.

**Key Sections**:
- Project summary & features
- Technology stack
- Current status & build stats
- Movie database overview
- FAQ

**Time to read**: ~10 minutes

---

### Document 2: ARCHITECTURE GUIDE
**File**: `01-ARCHITECTURE-GUIDE.md`

**Read this to**: Understand how the system is organized and designed.

**Key Sections**:
- High-level architecture
- Component layering (4 layers)
- Data flow patterns
- State management
- Routing with Wouter
- Design patterns & best practices

**Time to read**: ~20 minutes

---

### Document 3: SETUP GUIDE
**File**: `02-SETUP-GUIDE.md`

**Read this to**: Get the project running on your computer.

**Key Sections**:
- Prerequisites (Node.js, npm)
- Installation steps (5 minutes)
- Available npm scripts
- Environment variables
- Configuration files
- Troubleshooting common issues
- Deployment options

**Time to read**: ~15 minutes

---

### Document 4: PROJECT STRUCTURE
**File**: `03-PROJECT-STRUCTURE.md`

**Read this to**: Find where things are in the codebase.

**Key Sections**:
- Complete folder tree
- Folder-by-folder breakdown
- Root level files
- File count statistics
- Dependency relationships
- Key development paths

**Time to read**: ~15 minutes

---

### Document 5: COMPONENTS GUIDE
**File**: `04-COMPONENTS-GUIDE.md`

**Read this to**: Learn about all available components and how to use them.

**Key Sections**:
- 50+ UI primitives from Radix UI
- 7 feature components (MovieCard, MovieGrid, HallCard, Layout)
- Props interfaces & examples
- Best practices
- Component patterns

**Time to read**: ~30 minutes (reference document)

---

### Document 6: HOOKS & DATA API
**File**: `05-HOOKS-DATA-API.md`

**Read this to**: Understand custom hooks and data structures.

**Key Sections**:
- useMovies() — Fetch & sort movies
- useMovie() — Fetch single movie
- useHalls() — Fetch cinema halls
- useUser() — User state management
- use-mobile() — Mobile detection
- use-toast() — Notifications
- Movie & Hall data types
- Mock data structure
- Integration with external APIs

**Time to read**: ~20 minutes

---

### Document 7: PAGES & ROUTING
**File**: `06-PAGES-ROUTING.md`

**Read this to**: Understand all 12 pages and how routing works.

**Key Sections**:
- Route summary table
- 12 page descriptions with features
- Page layouts & mockups
- Hooks used in each page
- Navigation patterns
- Authentication flow
- Route metadata matrix

**Time to read**: ~25 minutes

---

### Document 8: GETTING STARTED
**File**: `07-GETTING-STARTED.md`

**Read this to**: Learn common development workflows with code examples.

**Key Sections**:
- Quick start (5 minutes)
- 10 common workflows with code
  1. Adding a new movie
  2. Modifying a page
  3. Adding a new component
  4. Adding a new page & route
  5. Working with hooks
  6. Using toast notifications
  7. Filtering & sorting
  8. Responsive design
  9. Type-safe components
  10. Form handling
- Debugging & troubleshooting
- Development checklists
- Learning path by role

**Time to read**: ~20 minutes

---

## 🎓 Reading Paths by Role

### 👨‍💼 Project Manager / Product Owner
1. **[00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md)** — What we built
2. **[06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)** — What users can do
3. Done! ✅

### 👨‍💻 New Developer Joining the Team
1. **[claude.md](claude.md)** — Understand the core logic & architecture
2. **[00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md)** — Understand project
3. **[02-SETUP-GUIDE.md](02-SETUP-GUIDE.md)** — Get it running locally
4. **[03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)** — Where things are
5. **[07-GETTING-STARTED.md](07-GETTING-STARTED.md)** — Common tasks
6. Explore the codebase! 🚀

### 🎨 Frontend Developer
1. **[claude.md](claude.md)** — Core decision patterns
2. **[01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)** — Design patterns
3. **[04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)** — Component APIs
4. **[05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)** — Data & hooks
5. **[07-GETTING-STARTED.md](07-GETTING-STARTED.md)** — Development workflows
6. Start building! 🎨

### 🔨 Full Stack Developer
1. **[claude.md](claude.md)** — Core architecture
2. Read all technical documents (comprehensive)
3. Focus on [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md) for backend integration
4. Modify [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md) section for API calls
5. Deploy following [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md#-deployment)

### 🚀 DevOps Engineer
1. **[02-SETUP-GUIDE.md](02-SETUP-GUIDE.md)** — Build & deployment
2. **[03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)** — Project layout
3. Set up CI/CD pipeline
4. Deploy to production

---

## 🔍 Finding What You Need

### "How do I add a new movie?"
→ [07-GETTING-STARTED.md - Workflow 1](07-GETTING-STARTED.md#workflow-1-adding-a-new-movie)

### "What components are available?"
→ [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)

### "How do I create a new page?"
→ [07-GETTING-STARTED.md - Workflow 4](07-GETTING-STARTED.md#workflow-4-adding-a-new-page--route)

### "Where is the data stored?"
→ [03-PROJECT-STRUCTURE.md - src/data/](03-PROJECT-STRUCTURE.md#src-data--mock-data) & [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)

### "How does authentication work?"
→ [05-HOOKS-DATA-API.md - useUser()](05-HOOKS-DATA-API.md#useuser--user-state-management) & [06-PAGES-ROUTING.md - Auth Flow](06-PAGES-ROUTING.md#-authentication-flow)

### "What's the project structure?"
→ [03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)

### "How do I integrate with a real API?"
→ [05-HOOKS-DATA-API.md - Integrating External Data](05-HOOKS-DATA-API.md#-integrating-external-data)

### "How do I deploy this?"
→ [02-SETUP-GUIDE.md - Deployment](02-SETUP-GUIDE.md#-deployment)

### "What does the app do?"
→ [00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md)

### "How does the routing work?"
→ [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)

---

## 📊 Documentation Statistics

| Metric | Value |
|--------|-------|
| **Total Documents** | 9 markdown files |
| **Total Sections** | 120+ sections |
| **Total Code Examples** | 60+ examples |
| **Total Pages Documented** | 12 pages |
| **Total Components Documented** | 57 components |
| **Total Hooks Documented** | 6 hooks |
| **Total Workflows Documented** | 10 workflows |
| **Total Algorithms Documented** | 4 core algorithms |
| **Estimated Reading Time** | ~3 hours (full) or ~45 minutes (quick overview) |

---

## ✅ What This Documentation Covers

- ✅ Project overview & features
- ✅ Complete architecture explanation
- ✅ Installation & setup
- ✅ Folder structure & file organization
- ✅ All 50+ UI components
- ✅ All 7 feature components
- ✅ All custom hooks (6 total)
- ✅ Data types & mock data
- ✅ All 12 pages & routes
- ✅ Common development workflows
- ✅ Code examples & patterns
- ✅ Debugging & troubleshooting
- ✅ Deployment options
- ✅ Best practices

---

## ❓ FAQ - Documentation

**Q: How long will it take to read all docs?**
A: ~2.5 hours for complete reading, or ~30 minutes for quick overview of key docs.

**Q: Can I skip some documents?**
A: Yes! Use the [Reading Paths by Role](#-reading-paths-by-role) section to find what's relevant for you.

**Q: Are there code examples?**
A: Yes! Almost every concept has code examples. See [07-GETTING-STARTED.md](07-GETTING-STARTED.md) for practical examples.

**Q: Can I find information about a specific component?**
A: Yes! See [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md) for all components with props and usage.

**Q: How do I set up the project?**
A: See [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md) — it takes only 5 minutes.

**Q: What if I find an error in the docs?**
A: These docs are automatically generated from the codebase. They're kept up-to-date!

---

## 🔗 Quick Links

- 🧠 **Brain of Project** → [claude.md](claude.md)
- 📖 **Project Overview** → [00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md)
- 🏗️ **Architecture Guide** → [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md)
- 🚀 **Setup Guide** → [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md)
- 📂 **Project Structure** → [03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)
- 🎨 **Components Guide** → [04-COMPONENTS-GUIDE.md](04-COMPONENTS-GUIDE.md)
- 🎣 **Hooks & Data** → [05-HOOKS-DATA-API.md](05-HOOKS-DATA-API.md)
- 🗺️ **Pages & Routing** → [06-PAGES-ROUTING.md](06-PAGES-ROUTING.md)
- ⚡ **Getting Started** → [07-GETTING-STARTED.md](07-GETTING-STARTED.md)

---

## 🎯 Start Here

**Want to understand the core logic?** Start with [claude.md](claude.md) (25 minutes)

**New to Nepali Cinema?** Start with [00-PROJECT-OVERVIEW.md](00-PROJECT-OVERVIEW.md) (10 minutes)

**Want to understand the code?** Read [01-ARCHITECTURE-GUIDE.md](01-ARCHITECTURE-GUIDE.md) (20 minutes)

**Ready to code?** Follow [02-SETUP-GUIDE.md](02-SETUP-GUIDE.md) then [07-GETTING-STARTED.md](07-GETTING-STARTED.md)

**Need specific info?** Use [Finding What You Need](#-finding-what-you-need) section above

---

## 📞 Support

- **Can't find what you need?** Check the search function in your editor (Ctrl+F)
- **Have a question?** Look for the section header most related to your question
- **Need clarification?** Each document has cross-references to related docs

---

## 🎬 Let's Build!

You now have complete documentation of the Nepali Cinema project. Pick a document from above and start exploring!

**Happy coding! 🚀**

---

**Last Updated**: April 2026 | **Status**: Complete & Production-Ready
