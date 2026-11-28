# Premium Developer Portfolio

A dark-themed, photo-enhanced personal portfolio for a BTech student targeting campus
placements, internships, and entry-level software engineering roles. Built to feel like a
professional product site — not a student template — while staying **honest**: no invented
metrics, achievements, or fake functionality anywhere.

![Stack](https://img.shields.io/badge/React_19-TypeScript-Vite_6-Tailwind_4-0ea5ff)

## ✨ Features

- **Floating portrait hero** — large 4:5 photograph on the right with blue→violet ambient
  glow, slow orbital ring, restrained particles, gradient border, and a gentle 7s float.
  Graceful, clearly-marked placeholder until you add your photo.
- Sticky nav with active-section indicator, smooth anchors, and an accessible mobile menu
  (focus trap, Escape, scroll lock, focus return).
- About, Skills (6 grouped categories, real brand icons, no fake percentages), filterable
- Projects with accessible native-`<dialog>` case studies, Education timeline, optional
  Certifications (auto-hidden when empty), Coding Profiles, Contact, Footer.
- **Résumé button that verifies a real PDF exists** before opening it — honest toast if missing.
- **Contact form that only renders when a real endpoint is configured** — validation,
  loading/success/error states, honeypot spam protection. Never a fake success message.
- SEO from one config file (title, description, Open Graph, Twitter card, canonical),
  favicon, social sharing image, robots.txt, sitemap.
- `prefers-reduced-motion` fully respected · WCAG 2.2 AA-minded · self-hosted variable fonts.

## 🚀 Quick start

```bash
npm install
npm run dev        # local dev server → http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build → http://localhost:4173
```

## 🗂 Structure

```
src/
├── data/            ← ALL content lives here (edit these first)
│   ├── config.ts        name, role, college, email, photo, socials, hero text
│   ├── skills.ts        skill categories (prune what you don't use)
│   ├── projects.ts      project entries + verification status
│   ├── education.ts     degree details, CGPA/coursework (null = hidden)
│   ├── certifications.ts  verified entries only (empty = section hidden)
│   ├── navigation.ts    nav items (adapts to visible sections)
│   └── types.ts         shared content types
├── components/      reusable UI (PortraitFrame, Navbar, ProjectCard, Toast…)
├── sections/        Hero, About, Skills, Projects, Education, Profiles, Contact…
├── hooks/           useActiveSection
├── lib/             résumé verification
└── styles/          design tokens + globals (Tailwind v4)
public/              portrait.jpg, resume.pdf (you add), favicon, og-image, robots, sitemap
scripts/             asset generation, photo optimization, QA, Lighthouse
```

## 🖼 Your photograph

**Your real photo is already integrated** — the hero serves the optimized
`public/portrait.webp` (≈45 KB), with `public/portrait.jpg` as a fallback.
To swap in a different photo later:

**Option A — drop-in:** replace `public/portrait.webp` (and `.jpg`) with your photo.
A vertical 4:5 photo (e.g. 1200×1500) works best.

**Option B — optimized (recommended):**
1. Put your original at `photo-source/portrait.jpg`
2. Run `npm run photo` → auto-orients, resizes to ≤1400px, writes
   `public/portrait.jpg` + `public/portrait.webp`
3. Optional: set `photo.src: '/portrait.webp'` in `src/data/config.ts` for extra savings.

Fine-tune the crop with `photo.objectPosition` (default `"50% 30%"` — lower the % if your
face sits higher in the frame). The frame never stretches or distorts the image
(`object-fit: cover`, fixed aspect ratio, explicit dimensions → zero layout shift).

## 📄 Add your résumé

1. Export your real résumé as PDF.
2. Save it as `public/resume.pdf` (suggested professional name: `YourName_Resume.pdf`
   — update `resumeUrl` in config if you rename it).
3. Both the nav and hero buttons verify the file exists, then open it in a new tab.
   Until then, visitors get an honest "coming soon" toast — never a broken download.

## ✏️ Replace personal details

Everything is in **`src/data/config.ts`**: name, branch, college, graduation year, location,
email, GitHub/LinkedIn/LeetCode/HackerRank URLs, hero headline/intro, toolkit icons, About
paragraphs. Empty social URLs render graceful "not linked yet" states — no dead links.

SEO tags update automatically from the same file. After deploying, set `siteUrl` to your
domain (enables canonical + og:url) and update `public/robots.txt` + `public/sitemap.xml`.

## 🧩 Projects — verified against real repositories

`src/data/projects.ts` features your **actual GitHub work**:

| Project | Status | Evidence |
|---|---|---|
| **SmartBank** (`banking_dashboard`) | ✅ verified | Features documented from `server/src/index.ts` (JWT + refresh rotation, bcrypt, rate limiting, lockout, reset flow, dashboard/accounts/transactions/beneficiaries APIs) and `client/package.json` (React 19, Tailwind, Recharts, Zod) |
| **Student Performance Analytics Dashboard** | ✅ verified | Features from the repo README (filters, subject-wise charts, ranking, CSV export) + Dockerfile |
| **RakeshAi** |  early stage | Repo currently holds the README — honestly labeled until code lands |

To add a project: copy an entry, fill real details, link the repo, set `status: 'verified'`.
SmartBank keeps its "simulated data — not a real financial service" note (the server uses
in-memory mock data); keep it unless that ever changes.

## 🎓 Education & certifications

- `education.ts`: CGPA, coursework, achievements are `null` (hidden) until you supply real values.
- `certifications.ts`: empty by default — the section **and its nav link** stay hidden.
  Add verified entries (title, issuer, date, verification URL) to make them appear.

## ✉️ Contact form (optional, real submissions only)

The form renders **only** when `VITE_CONTACT_ENDPOINT` is set — otherwise the contact
section shows email + socials (no fake form).

1. Create a free form at [formspree.io](https://formspree.io) (or any JSON-accepting endpoint).
2. Copy `.env.example` → `.env` and set:
   ```
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/yourFormId
   ```
3. Rebuild. The form POSTs JSON and shows success **only on a real 2xx response**.

`VITE_*` variables are public by design — never put secret keys in them. For providers
requiring secrets, proxy through a serverless function (Netlify/Vercel) instead.

## 🧪 Testing (actually executed for this build)

```bash
npm run build && npm run preview   # terminal 1
npm run qa                         # terminal 2 — 63 Playwright checks
npm run lighthouse                 # real mobile-preset audit via Playwright Chromium
```

Latest results (production build, mobile preset):

| Check | Result |
|---|---|
| Playwright QA suite | **63/63 passed** |
| Lighthouse Performance | **97** |
| Lighthouse Accessibility | **100** |
| Lighthouse Best Practices | **100** |
| Lighthouse SEO | **100** |
| LCP / TBT / CLS | 2.3 s / 30 ms / **0** |

QA covers: 5 viewports (360→1600px) with zero horizontal overflow, portrait loading/crop/
proportions, real-photo swap pipeline, nav anchors + active indicator, mobile menu focus
management, project filters, case-study dialog + Escape, résumé missing **and** present
paths, skip link, back-to-top, SEO tags, alt text, button names, reduced-motion, and zero
console/runtime errors. Screenshots + JSON reports land in `qa-artifacts/`.

## 🌐 Deployment

**Vercel** — import the repo; framework preset "Vite"; build `npm run build`; output `dist`. Done.

**Netlify** — import the repo; `netlify.toml` already configures build + publish + SPA fallback.

**Any static host** (Cloudflare Pages, GitHub Pages, S3…): upload `dist/` after `npm run build`.
For GitHub Pages under a subpath, set `base: '/<repo>/'` in `vite.config.ts`.

After deploying: set `siteUrl` in config, update `robots.txt`/`sitemap.xml`, rebuild, and
regenerate the sharing card if you customize it (`npm run assets` — it never overwrites an
existing portrait).

## ✅ Pre-deployment checklist

- [x] `config.ts`: name, branch, college, year, location, email, socials — all set
- [x] Your photo integrated + optimized (`npm run photo` → WebP hero, JPEG fallback)
- [x] Real résumé added (`public/K_Rakesh_Achari_Resume.pdf`) — keep CGPA in sync with the site (8.2/10)
- [x] Skills reflect repo-evidenced stack (add Java/C/SQL/ML libs if you use them)
- [x] Projects verified with real repo links (RakeshAi labeled early-stage)
- [ ] Education values real; certifications added or left hidden
- [ ] `siteUrl`, robots.txt, sitemap.xml point at your domain
- [ ] Optional: contact endpoint in `.env`
- [ ] `npm run build && npm run qa && npm run lighthouse` still green

## ♿ Accessibility & performance notes

- Semantic landmarks, one `h1`, valid definition lists, labelled controls, visible focus
  rings, skip link, focus-trapped menus/dialogs, `aria-live` status regions.
- All motion is CSS transform/opacity only, disabled under `prefers-reduced-motion`;
  content is never hidden from reduced-motion users.
- Hero photo: eager + `fetchpriority="high"` + explicit dimensions (no CLS); everything
  else is inline SVG (zero extra requests). Fonts are self-hosted variable WOFF2 with
  unicode-range subsetting — no external CDN dependency.
- Bundle: ~110 kB gzipped JS, ~9 kB gzipped CSS.
