# Setup Guide - Installation & Configuration

## 🚀 Getting Started in 5 Minutes

### Prerequisites

Ensure you have the following installed on your computer:

```bash
# Check versions
node --version    # Should be v16.0.0 or higher (v18+ recommended)
npm --version     # Should be v8.0.0 or higher
```

**Don't have Node.js?** Download from [nodejs.org](https://nodejs.org) (install LTS version)

---

## 📥 Installation Steps

### Step 1: Clone/Navigate to Project
```bash
cd d:\bishow-project\movie-recommndation-system\nepali-cinema
```

### Step 2: Install Dependencies
```bash
npm install
```

**Expected Output:**
```
added 303 packages, and audited 304 packages in ~13s
```

> **Tip**: First `npm install` may take 1-2 minutes. Subsequent installs are faster.

### Step 3: Run Development Server
```bash
npm run dev
```

**Expected Output:**
```
VITE v5.4.21 ready in 411 ms

Local:    http://localhost:5173/
Network:  http://[your-ip]:5173/
```

### Step 4: Open in Browser
- **Local Machine**: http://localhost:5173
- **Other Computer on Network**: http://[your-computer-ip]:5173

**That's it! 🎉** The app is now running locally.

---

## 🛠️ Available Scripts

Run these commands in the project directory:

### Development
```bash
npm run dev
```
- Starts Vite dev server on localhost:5173
- Hot Module Replacement (HMR) enabled — changes update instantly
- Use this for active development

### Production Build
```bash
npm run build
```
- Builds optimized production bundle
- Output: `dist/public/` folder
- Includes TypeScript compilation
- Creates minified CSS and JS

**Expected Output:**
```
vite v5.4.21 building for production...
✓ 1993 modules transformed.
✓ built in 3.18s

dist/public/index.html                0.80 kB
dist/public/assets/index-*.js         577.05 kB
dist/public/assets/index-*.css        139.44 kB
```

### Preview Production Build
```bash
npm run serve
```
- Serves the production build locally
- Use to test built version before deploying
- Runs on localhost:5173

### Type Check
```bash
npm run typecheck
```
- Runs TypeScript without emitting files
- Checks for type errors throughout codebase
- Good to run before committing

---

## ⚙️ Environment Variables

The app works **without** any `.env` file, but you can customize it:

### Optional Configuration

Create a `.env` file in the project root:

```bash
# Port for dev server (default: 5173)
PORT=5173

# Base path for deployments (default: "/")
BASE_PATH=/
```

### Environment Variables in Code

Access in TypeScript:
```typescript
const port = process.env.PORT || "5173";
const basePath = process.env.BASE_PATH || "/";
```

---

## 🗂️ Project Structure Quick Reference

```
nepali-cinema/
├── src/                        # Source code
│   ├── components/             # React components
│   │   ├── ui/                # UI primitives (50+)
│   │   ├── movies/            # Movie components
│   │   ├── halls/             # Hall components
│   │   └── layout/            # Layout components
│   ├── pages/                 # Full-page components (12 pages)
│   ├── hooks/                 # Custom hooks (4 hooks)
│   ├── data/                  # Mock data (movies.ts)
│   ├── assets/                # Images & static files
│   ├── lib/                   # Utilities (utils.ts)
│   ├── App.tsx                # Main router
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── docs/                      # Documentation (you are here!)
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript config
├── vite.config.ts             # Vite config
├── index.html                 # HTML entry point
└── public/                    # Static assets (favicon, etc.)
```

For detailed explanation, see [03-PROJECT-STRUCTURE.md](03-PROJECT-STRUCTURE.md)

---

## 📋 Configuration Files

### `tsconfig.json` — TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2020",           // Target ECMAScript version
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",           // JSX compilation
    "strict": true,               // Strict type checking
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./src/*"]          // Path alias
    }
  }
}
```

**Key Setting**: Path alias `@/*` → `src/*` allows cleaner imports:
```typescript
// Instead of
import Button from "../../../components/ui/button";

// Write
import Button from "@/components/ui/button";
```

### `vite.config.ts` — Build Configuration

```typescript
export default defineConfig({
  plugins: [
    react(),              // React plugin
    tailwindcss(),        // Tailwind CSS v4
  ],
  resolve: {
    alias: {
      "@": "src",         // Path alias
    },
  },
  server: {
    port: 5173,           // Dev server port
    host: "0.0.0.0",      // Accessible from network
  },
});
```

### `package.json` — Dependencies & Metadata

Key sections:
- **scripts**: npm commands (dev, build, serve, typecheck)
- **devDependencies**: Build tools (vite, react, tailwindcss)
- **dependencies**: Runtime libraries (react-query, wouter, etc.)

---

## 🎨 Styling Setup

### Tailwind CSS v4

The project uses **Tailwind CSS v4** with the `@tailwindcss/vite` plugin.

**Global styles** are in `src/index.css`:

```css
@import "tailwindcss";

/* Custom styles go here */
```

**Theme colors** are configured in Tailwind defaults. To customize, edit `vite.config.ts`:

```typescript
// tailwindcss({
//   theme: {
//     extend: {
//       colors: {
//         primary: "#your-color",
//       },
//     },
//   },
// })
```

### Dark Mode

Tailwind uses **class-based dark mode**:

```html
<!-- Light mode (default) -->
<div class="bg-white text-black">Light</div>

<!-- Dark mode (when .dark class is on html element) -->
<div class="dark:bg-black dark:text-white">Dark</div>
```

The `next-themes` package handles theme switching automatically.

---

## 🔍 Troubleshooting

### Issue: Port Already in Use

**Problem**: `EADDRINUSE: address already in use :::5173`

**Solution**:
```bash
# Kill process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use different port:
PORT=5174 npm run dev
```

### Issue: Module Not Found

**Problem**: `Error: Cannot find module '@/components/Button'`

**Solution**:
1. Check path alias in `tsconfig.json` (should be `@/*: ["./src/*"]`)
2. Restart dev server: `npm run dev`
3. Check file extension (should match import)

### Issue: TypeScript Errors

**Problem**: Red squiggly lines, build errors

**Solution**:
```bash
npm run typecheck
```

Check output for specific errors. Most are straightforward type mismatches.

### Issue: Slow Build/Dev Server

**Problem**: Dev server slow, large bundle

**Solution**:
- Fresh install: `rm -rf node_modules && npm install`
- Restart dev server: Ctrl+C, then `npm run dev`
- Check disk space (build needs ~500MB temporary)

### Issue: Hot Module Replacement (HMR) Not Working

**Problem**: Changes don't reflect in browser automatically

**Solution**:
1. Hard refresh browser: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
2. Check dev server console for errors
3. Ensure browser supports ES2020

### Issue: `npm install` Fails

**Problem**: Installation errors or vulnerabilities

**Solution**:
```bash
# Clear cache
npm cache clean --force

# Try install again
npm install

# If errors persist, check Node version
node --version  # Should be v16+
```

---

## 📦 Dependencies Overview

### Core Framework
- **react** (18.0.0) — UI library
- **react-dom** (18.0.0) — DOM rendering
- **typescript** (5.x) — Type safety

### Build Tools
- **vite** (5.0.0) — Build tool
- **@vitejs/plugin-react** (4.0.0) — React plugin
- **@tailwindcss/vite** (4.0.0) — Tailwind plugin

### UI & Styling
- **tailwindcss** (4.0.0) — CSS framework
- **radix-ui** (30+ packages) — Component primitives
- **framer-motion** (10.0.0) — Animations

### Routing & State
- **wouter** (3.3.5) — Lightweight routing
- **@tanstack/react-query** (5.0.0) — Server state
- **react-hook-form** (7.55.0) — Form handling

### Utilities
- **sonner** (0.10.0) — Toast notifications
- **lucide-react** (0.400.0) — Icon library
- **zod** (3.0.0) — Schema validation
- **clsx** (2.0.0) — Class merging

**Total**: 303 packages installed

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates `dist/public/` folder with optimized files:
- `index.html` — Single page
- `assets/index-*.js` — Minified JavaScript
- `assets/index-*.css` — Minified CSS

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist/public
```

### Deploy to Static Host (Any)

Simply upload the contents of `dist/public/` to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Any web server

---

## 🔐 Security Notes

### Environment Variables
- **Never commit `.env` files** with secrets
- Use environment variable services for secrets
- This app has no sensitive data in `.env`

### Dependencies
- Check for vulnerabilities: `npm audit`
- Update dependencies: `npm update`
- Use `npm ci` in CI/CD for reproducible installs

---

## 🆘 Getting Help

**Common Issues**:
1. **Dev server won't start** → Check Node/npm versions and port availability
2. **Build fails** → Run `npm run typecheck` to find errors
3. **Hot reload not working** → Hard refresh browser, restart dev server
4. **Module not found** → Check path alias and file paths

**For More Help**:
- Check [Architecture Guide](01-ARCHITECTURE-GUIDE.md) for design patterns
- Browse [Project Structure](03-PROJECT-STRUCTURE.md) for file organization
- See [Getting Started](07-GETTING-STARTED.md) for common workflows

---

## ✅ Checklist: Ready to Develop?

- [x] Node v16+ installed (`node --version`)
- [x] npm v8+ installed (`npm --version`)
- [x] Project cloned/navigated to
- [x] Dependencies installed (`npm install`)
- [x] Dev server running (`npm run dev`)
- [x] Browser opened to localhost:5173
- [x] Changes hot-reload (try editing a page)

**All set! 🎬** Next step: Read [Getting Started](07-GETTING-STARTED.md) to learn common development workflows.
