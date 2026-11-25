# TEDx7.0 — TEDxMDIGurgaon

A single-page, static website. It builds to plain HTML, CSS and JavaScript, so it runs on any shared hosting (cPanel, FTP). No Node, PHP or database is needed on the server.

Built with React 18 and Vite 5. Node is only needed on your own computer to edit and build.

## Quick start

```bash
nvm use            # reads .nvmrc (Node 20.11.1). Any Node 18+ works.
npm install
npm run dev        # live preview at http://localhost:5173
npm run build      # production files in dist/
npm run preview    # test the built site at http://localhost:4173
```

## Editing content (no code needed)

Everything you see on the page lives in `src/content/*.json`. Edit, save, and the page updates.

| File | What it controls |
| --- | --- |
| `site.json` | Name, edition, **theme name and tagline**, YouTube channel link, URL, date, venue, email, phone, brochure link, "created by" credit, social links, waitlist settings, nav links, **which sections are shown and in what order** |
| `hero.json` | Headline (wrap a word in `*stars*` to colour it red), quote, hero video (YouTube ID, start time, loop length) |
| `story.json` | The four scroll-story statements |
| `theme.json` | Theme section copy and its four pillars |
| `why.json` | "Why this matters" statements |
| `about.json` | About TED, TEDx and TEDxMDIGurgaon |
| `speakers.json` | **This year's speakers** (empty = "yet to be announced" teaser). See `speakers.example.json` for the entry format |
| `editions.json` | Past editions and their speakers (also feeds the stats and timeline) |
| `experience.json` | Experience cards |
| `stats.json` | Numbers section. Items with `source` are calculated from the data; items with `value` are typed in |
| `memories.json` | Talk videos (the first is the large one) and the slideshow photos with alt text |
| `waitlist.json`, `contact.json`, `faq.json` | Waitlist, contact (Write to us and Download brochure buttons) and FAQ copy |
| `team.json`, `alumni.json` | Current teams (no `photo` = initials tile) and alumni batches |

### Common tasks

- **Hide or reorder a section:** in `site.json` > `sections`, set `"enabled": false` or move the line. Nav links for hidden sections disappear automatically.
- **Change the theme:** edit `site.json` > `theme` (`name` and `tagline`). The page title, share text, hero, theme section, timeline and footer all update. Then run `npm run og` to refresh the share image. Copy that mentions the theme in `hero.json` (headline, quote), `theme.json` (pillars, closing line), `story.json` and `why.json` is normal editable text, so reword it if the new theme needs it. The hero background is made by `npm run hero-bg`. In any content text you can write `{theme}`, `{tagline}`, `{edition}`, `{email}`, `{phone}`, `{youtube}`, `{map}`, `{instagram}`, `{linkedin}` or `{facebook}`, and links as `[label](https://…)`, `[label](#section)` or `[label](mailto:{email})`.
- **Announce speakers:** add entries to the `speakers` array in `speakers.json` (copy the format from `speakers.example.json`: `name`, `role`, optional `bio`, `photo`, `featured`). As soon as the array has entries, the x teaser is replaced by the speaker cards. Without a `photo` an initials tile is shown.
- **Add a team member:** add `{ "name": "…", "photo": "img/team/name.webp" }` to a group in `team.json`. Omit `photo` for an initials tile. When a team rotates out, move the names into a new batch at the top of `alumni.json`.
- **Edit the FAQ:** `faq.json` items are `q` and `a`; answers support the tokens and links above.
- **YouTube channel link:** `site.json` > `youtube.channelUrl` (used in Memories and the FAQ).
- **Set the event date or venue:** `site.json` > `date.label` and `venue`.
- **Use a form for the waitlist:** put a Google Form (or similar) link in `site.json` > `waitlist.url`. If empty, the button opens a pre-filled email to `contact.email`.
- **Add a talk video:** add an entry to `memories.json` > `videos` (`id`, `title`, `speaker`, `edition`, `poster`). If the video's owner has disabled embedding, add `"embeddable": false` and the card opens YouTube in a new tab instead of playing in the page. Posters live in `public/img/video/` (16:9, 1280x720 or 640x360).
- **Change the logo or icons:** replace `public/img/TEDxMDIGurgaonLogo.png`, then run `npm run icons`. It rebuilds the transparent `public/img/logo.png` used in the header, footer and share image, plus `favicon.ico` and `apple-touch-icon.png`.
- **Change the hero video:** `hero.json` > `video` (`id` is the part after `v=` in the YouTube URL; `start` is in seconds; also replace the poster image).

## Adding or replacing photos

Put original photos anywhere, then convert them (resizes, crops and compresses to WebP):

```bash
# Speaker portraits, 640x800 crop
npm run images -- --out public/img/speakers --size 640x800 ~/Desktop/jane-doe.jpg
# Gallery photo, 1200px wide, keeps proportions
npm run images -- --out public/img/gallery --size 1200x ~/Desktop/photo.jpg
```

The output file name is lower-cased and hyphenated (`Jane Doe.JPG` becomes `jane-doe.webp`). Reference it in the matching JSON file. For gallery photos also add the `w`/`h` printed by the script and a short `alt` description.

To regenerate the social-share image after changing the theme text: `npm run og`.

## Deploying to shared hosting (cPanel / FTP)

1. Run `npm run build`.
2. Upload **the contents of the `dist/` folder** (not the folder itself) to `public_html/` using cPanel File Manager or an FTP client. Make sure hidden files are shown so `.htaccess` is included.
3. Open your domain. Done.

Notes:

- **Sub-folder install** (for example `yourdomain.com/tedx/`): upload into that folder. Asset paths are relative, so it works as is. Also change the `ErrorDocument` line in `.htaccess` and the link in `404.html`.
- **HTTPS:** enable SSL in cPanel, then uncomment the redirect block in `.htaccess`.
- **Updating:** change content, run `npm run build`, upload `dist/` again. File names change on each build, so old files can be deleted.

Free static hosts also work with no config: Netlify, Vercel, Cloudflare Pages and GitHub Pages (build command `npm run build`, output folder `dist`).

## Before launch checklist

- [ ] `site.json` > `url` is the real domain (used for canonical URL, share image, sitemap).
- [ ] Event date and venue confirmed in `site.json`.
- [ ] Speaker lineup in `speakers.json` is confirmed and photo permission is obtained; update the FAQ answer "Who are the speakers?".
- [ ] Team and speaker photo consent is in place.
- [ ] Past-speaker lists in `editions.json` verified by the team (editions with no speakers listed, currently 1.0 to 3.0, are left out of the Past speakers carousel).
- [ ] Waitlist email `tedx@mdi.ac.in` is monitored, or a form URL is set.
- [ ] Open the live site on a phone and test the hero video with sound.

## Project layout

```
src/
  content/        All editable text and data (JSON)
  components/
    sections/     One component and one CSS file per page section
    ui/           Reusable pieces: Section, Reveal, Button, Slideshow, Lightbox, VideoCard...
  hooks/          useInView, useScrollProgress, useActiveSection, usePrefersReducedMotion, useAutoplay
  lib/            Small helpers (asset paths, mailto, YouTube loader, site config)
  styles/         Design tokens (colours, type), base, shared UI and layout CSS; frames.css makes each screen fit the window
  sections.js     Maps section ids from site.json to components
public/           Copied as-is into dist/ (images, favicon, .htaccess, 404.html)
scripts/          Image optimiser, share-image, logo/icon and hero-background generators
legacy-v1/        Previous version, kept for reference only. Not part of the build
```

To add a new section: create `src/components/sections/MySection.jsx`, register it in `src/sections.js`, and add `{ "id": "mysection", "enabled": true }` to `site.json`.

## Design and accessibility notes

- **One screen per frame (desktop):** each section, or each part of a long section (Theme, Memories and Team have two), is a `<Frame>` that is exactly one window tall with its content centred. Sizes use viewport height, so it fits typical laptop windows (checked from 1366x650 up to 1920x1080). All of this lives in `src/styles/frames.css`. On phones and in windows shorter than 640px, sections simply flow and scroll. If you add a lot of content to a frame (for example 8 speakers), that frame grows beyond one screen rather than being cut off.
- **Photos and past speakers move by themselves:** the Memories photos are a slideshow (one large photo, a tile for each photo below it) and the Past speakers are one carousel, newest edition first (one card every 2 seconds). Both advance automatically, pause while the pointer or keyboard focus is inside them, off-screen, and when the visitor presses Pause, and never advance for visitors who prefer reduced motion. The edition buttons jump to that edition's first speaker. Every photo in `memories.json` needs correct `w` and `h`.
- **Team:** the two newest teams follow each other directly instead of one screen each.

- Colours are the brand red `#ed0028`, black and white (`src/styles/tokens.css`). Small red text on grey or off-white backgrounds uses a slightly darker red (`--red-ink`) because `#ed0028` falls below WCAG AA contrast there; on white, black and dark backgrounds the brand red is used as is.
- Respects `prefers-reduced-motion`: no autoplay video (the visitor presses play), the scroll story becomes a plain list, and reveal animations are off.
- Keyboard accessible: skip link, visible focus rings, accordion and image viewer.
- The hero video is one YouTube player that loops a short muted highlight, pauses when off-screen, and has a "Play with sound" toggle. Videos in the Memories section load only when clicked.
- TEDx requirements: the "x = independently organized TED event" description and the licence line appear in the footer.
