# Mohammed El Fouissi — AI Engineering Portfolio

A bilingual (French/English), accessible portfolio for an AI and machine-learning engineer. Built with React, TypeScript, Vite and Tailwind CSS.

The site is a static single-page application with localized routes, project case studies, a theme system, generated social metadata and a contact form that can post to an external endpoint.

## Highlights

- **Bilingual routing** — French and English routes with canonical URLs and `hreflang` alternates.
- **Dark/light themes** — persisted preference, system default and a pre-paint bootstrap that avoids a theme flash.
- **Accessible interactions** — skip link, keyboard focus management, focus trap for the mobile menu, semantic landmarks, labelled form errors and reduced-motion support.
- **Project case studies** — seven projects with localized detail pages and an accessible back link.
- **Performance-conscious assets** — self-hosted variable fonts, WebP portraits with fallbacks, lazy-loaded routes and a canvas animation that pauses offscreen.
- **Production metadata** — per-route title/description/Open Graph tags, JSON-LD, favicon, touch icon, manifest, sitemap and robots file.
- **Deployment hardening** — SPA rewrites and security headers for Vercel/Netlify/Cloudflare Pages.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 18, TypeScript |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Motion | Framer Motion |
| Routing | React Router 6 |
| i18n | i18next, react-i18next |
| Metadata | react-helmet-async |
| Icons | Lucide React |
| Quality | ESLint 9, Vitest, Testing Library |

## Requirements

- Node.js 20 or 22
- npm 10+

## Getting started

```bash
npm ci
npm run dev
```

The development server runs at <http://localhost:3000> (port 3000 is strict).

```bash
npm run build
npm run preview
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint with zero-warning enforcement |
| `npm run lint:fix` | Apply ESLint fixes |
| `npm run type-check` | Run TypeScript without emitting files |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run tests with V8 coverage |

## Environment variables

Copy `.env.example` to `.env` for local overrides:

```env
# Optional contact form endpoint
VITE_CONTACT_FORM_ENDPOINT=

# Public production origin used for canonical/Open Graph URLs
VITE_BASE_URL=https://mohammedelfouissi.com
```

`VITE_BASE_URL` must be the final public origin, without a trailing slash. It is used for canonical links, `hreflang`, Open Graph URLs and JSON-LD.

Without `VITE_CONTACT_FORM_ENDPOINT`:

- in development, the contact form simulates a successful send so the UI can be exercised;
- in production, it shows an "unavailable" message with a `mailto:` fallback instead of falsely reporting success.

The endpoint receives a JSON body with `name`, `email`, `subject` and `message`. Validate and rate-limit submissions on the server; client-side checks are only a convenience.

## Project structure

```text
portfolio/
├── public/                     # Favicons, header rules, manifest, sitemap, theme bootstrap
├── src/
│   ├── assets/                 # Portrait images and CV PDFs
│   ├── components/
│   │   ├── diagrams/           # Canvas network visualization
│   │   ├── layout/             # Layout, footer, error boundary
│   │   ├── navigation/         # Navbar
│   │   └── ui/                 # Shared UI, mirror portrait, CV picker
│   ├── contexts/               # Theme context
│   ├── hooks/                  # Reduced-motion hook
│   ├── lib/                    # i18n initialisation
│   ├── locales/                # fr.json and en.json
│   ├── pages/                  # Project detail and 404 pages
│   ├── sections/               # Home sections
│   ├── styles/                 # Tailwind entry, tokens and component styles
│   ├── test/                   # Vitest/jsdom setup
│   ├── utils/                  # SEO, translation and security helpers
│   ├── App.tsx                 # Routes and global metadata
│   └── main.tsx                # Application entry point
├── eslint.config.js
├── vitest.config.ts
├── vercel.json
└── vite.config.ts
```

## Routing and SEO

- `/:lang` — home, where `lang` is `fr` or `en`
- `/:lang/projects/:slug` — project case study
- Unknown routes render a localized 404 page with `noindex`.

Canonical URLs and `hreflang` alternates are generated in `src/utils/seo.ts`; the `x-default` alternate points to the French page. Project pages add page-specific Open Graph and Twitter metadata plus JSON-LD. The home page adds Person JSON-LD.

The sitemap and robots file in `public/` are static. If the production domain changes, update all three places together:

1. `VITE_BASE_URL` and `public/robots.txt`
2. `public/sitemap.xml`
3. `public/site.webmanifest` (`start_url`)

## Security and privacy

The deployed configuration includes:

- a restrictive Content Security Policy with no inline scripts;
- `X-Content-Type-Options: nosniff`;
- `X-Frame-Options: DENY` and `frame-ancestors 'none'`;
- a strict `Referrer-Policy`;
- a minimal `Permissions-Policy`;
- HSTS on HTTPS deployments.

`vercel.json` provides SPA rewrites and headers for Vercel. `public/_headers` and `public/_redirects` provide equivalent rules for Netlify and Cloudflare Pages. If your host ignores these files, configure the same headers and SPA fallback in the host dashboard.

The CSP allows `'unsafe-inline'` for styles because the app uses React inline style attributes for theme tokens. It does not allow inline scripts. `connect-src` permits `https:` so the optional contact endpoint works; tighten it to the endpoint origin if you know it.

This is a static site with no authentication or cookies. See `SECURITY.md` for the threat model and deployment checklist.

## Quality checks

Run the same checks locally that CI runs:

```bash
npm run lint
npm run type-check
npm test
npm run build
```

The Vitest suite covers the theme default/persistence behaviour, the mirror portrait's accessible reveal controls, the render error fallback, SEO URL helpers and the translation-array guard that prevents malformed project data from crashing a section.

GitHub Actions runs these checks on pushes to `main` and on pull requests (see `.github/workflows/ci.yml`).

## Deployment

### Vercel

Import the repository, use `npm run build` and publish `dist`. The included `vercel.json` rewrites unknown paths to `index.html` and applies security headers.

### Netlify or Cloudflare Pages

- Build command: `npm run build`
- Publish directory: `dist`
- Keep `public/_headers` and `public/_redirects` in the deployed output.

### GitHub Pages

GitHub Pages does not provide SPA rewrites by default. Either add a `404.html` fallback that serves the app shell, or switch the router to hash-based URLs and adjust the canonical URL logic. Do not deploy the current browser-history router to GitHub Pages without a fallback.

### Post-deployment checks

- Confirm deep links such as `/fr/projects/text-to-sql` load directly.
- Check the response headers with your host's header inspector.
- Verify canonical, `hreflang` and Open Graph URLs use the final domain.
- Open the sitemap and confirm every URL resolves.
- Test both languages, both themes, keyboard navigation and reduced motion.
- Submit the contact form only after configuring and testing the endpoint.

## Content updates

### Add a project

1. Add the project object to `projects.items` in `src/locales/fr.json` and `src/locales/en.json`.
2. Add its slug to `PROJECT_KEYS` in `src/sections/ProjectsSection.tsx`.
3. Add the same slug to `VALID_PROJECTS` in `src/pages/ProjectDetailPage.tsx`.
4. Add the localized URLs to `public/sitemap.xml`.

Included fields include `title`, `category`, `short_description`, `overview`, `problem`, `objectives`, `architecture_details`, `technologies_list`, `challenges_text`, `limitations_text`, `improvements_text` and the optional `security_note`.

### Update the CV

Replace the PDFs in `src/assets/` and update the imports in `src/components/ui/CVDownloadButton.tsx`. The component keeps the selected CV language in sync with the site language and exposes the choice as a labelled button group.

### Change theme tokens

Edit the CSS variables in `src/styles/globals.css`. Keep the pre-paint theme bootstrap (`public/theme-init.js`) and `ThemeContext` in sync when renaming the storage key or default theme.

## Accessibility and performance notes

- The skip link targets `#main-content`; the mobile menu traps focus, closes on Escape and restores focus.
- Decorative portraits/diagrams are hidden from assistive technology; the reveal control has an explicit label and pressed state.
- Motion is disabled or reduced under `prefers-reduced-motion`.
- The mirror portrait pauses idle animations offscreen; the canvas animation pauses offscreen and when the tab is hidden.
- Fonts are self-hosted variable WOFF2 files; portraits are served as WebP with fallbacks.
- The site targets WCAG 2.2 AA. Automated linting helps, but validate with a screen reader and keyboard before publishing.

## License

© 2026 Mohammed El Fouissi. All rights reserved.

## Contact

- Email: <elfouissimohammed@gmail.com>
- LinkedIn: <https://www.linkedin.com/in/mohammed-el-fouissi>
- Phone: +212 6 69 35 72 07
