# TEDx7.0 — Conscious Futures | TEDxMDIGurgaon

A world-class, premium landing page for TEDx7.0 by TEDxMDIGurgaon.

**Theme:** Conscious Futures — Ideas → Action → Impact

---

## Tech Stack

- **React 18** + **Vite 5** — lightning fast build tooling
- **Tailwind CSS 3** — utility-first styling with custom TED design system
- **Framer Motion 11** — premium animation library
- **Lucide React** — minimal icon set
- **Canvas 2D API** — particle field & network visualization

---

## Local Development

Requires **Node.js 18+** (or 20+).

```bash
# Clone or open in editor
cd TEDxMDI

# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

If you have nvm, the correct Node version is pinned in `.nvmrc`:
```bash
nvm use
npm install
npm run dev
```

---

## Free Deployment Options

### Option 1 — Vercel (Recommended, ~30 seconds)

1. Push to a GitHub / GitLab repo
2. Go to [vercel.com](https://vercel.com) → "New Project"
3. Import the repo
4. Vercel auto-detects Vite — click **Deploy**

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel --prod
```

### Option 2 — Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import from Git"
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy**

A `netlify.toml` is already included.

Or drag-and-drop the `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop).

### Option 3 — GitHub Pages

1. Add to `vite.config.js`:
   ```js
   base: '/your-repo-name/',
   ```
2. Install `gh-pages`:
   ```bash
   npm install -D gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
4. Run:
   ```bash
   npm run deploy
   ```

### Option 4 — Cloudflare Pages

1. Push to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com) → "Create a project"
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy

---

## Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | Full-screen with animated particles, cinematic video preview, quote, magnetic CTAs |
| 2 | **Story Transition** | Scroll-based word transformation storytelling |
| 3 | **Theme Reveal** | Animated timeline of all 7 TEDxMDI editions |
| 4 | **Why This Matters** | Editorial layout with bold statements |
| 5 | **Speakers** | Premium card grid with 3D hover & spotlight effects |
| 6 | **Experience** | Horizontal scroll topic cards |
| 7 | **Ideas to Impact** | Interactive Canvas network visualization |
| 8 | **Statistics** | Animated counters triggered on scroll |
| 9 | **Video Memories** | TEDx6.0 highlights carousel |
| 10 | **Tickets** | Glass morphism pricing cards |
| 11 | **FAQ** | Smooth accordion |
| 12 | **Footer** | Newsletter + social links |

---

## Customization

### Update real speaker data
Edit `src/data/speakers.js` — replace placeholder data with real speaker names, titles, talks, and photos.

To use photos, update `SpeakerCard` in `src/components/Speakers.jsx`:
```jsx
// Replace the initials div with:
<img src={speaker.imageUrl} alt={speaker.name} className="w-full h-full object-cover" />
```

### Update ticket pricing / links
Edit `src/data/tickets.js`. Update the `onClick` handler in `Tickets.jsx` to link to your ticketing platform (e.g. Insider, Unstop, Konfhub).

### Update event date
Add the event date to the Hero section in `src/components/Hero.jsx`.

### Change video
Replace the YouTube ID `0xKkEdv55Q0` in `src/components/Hero.jsx` and `src/components/VideoMemories.jsx`.

---

## Design System

| Token | Value |
|-------|-------|
| TED Red | `#EB0028` |
| Background | `#080808` |
| Card | `#0E0E0E` |
| Font | Inter |
| Border radius | 12–24px |
| Spacing unit | 8px |

---

## Performance

Production build: **~104 kB gzipped** total JavaScript.

- Code-split into vendor, motion, and app chunks
- Lazy-loaded images via `loading="lazy"`
- Particle canvas uses `requestAnimationFrame` with cleanup
- CSS animations use `transform` + `opacity` only (no layout thrashing)
- `prefers-reduced-motion` supported
