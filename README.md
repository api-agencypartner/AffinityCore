# AffinityCore website

Next.js (static export) with GSAP, Lenis and Three.js.

- `npm install`, then `npm run dev` to work locally
- `npm run build` writes the finished site to `out/`
- `bash scripts/deploy.sh` builds and publishes `out/` to the `gh-pages` branch (GitHub Pages preview)
- `node scripts/check.mjs <address>` checks every page on all agreed screens and runs WCAG 2.2 AA scans

| Folder | What is in it |
| --- | --- |
| `app/` | One folder per page, with its own styles. `globals.css` is shared |
| `components/` | Header, footer, contact form, FAQ, and one folder per page |
| `lib/site.js` | All addresses. Set `built: true` when a page goes live and every link follows |
| `lib/motion/` | Animations. `core.js` draws pictures as squares, `start.js` runs on every page |
| `public/maps/` | Greyscale pictures that are drawn as squares |

Before launch: set `NEXT_PUBLIC_INDEX=1` (search engines are blocked in the preview) and connect the contact form in `components/ContactForm.jsx`.
