# Portfolio — Nicolás Ledesma

Personal developer portfolio built with [Astro](https://astro.build). Static, fast, no client framework.
Live at **https://ledesmanicolas05.github.io**.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Edit your info

Everything personal lives in **`src/data/profile.ts`**: name, role, headline, bio, skills, "learning" list, email, GitHub, LinkedIn and CV.

- Words between `*asterisks*` in `hero.headline` get the orange accent.
- To offer a CV: drop the file at `public/cv.pdf` and set `contact.cv: '/cv.pdf'`.
- `location` is empty on purpose; fill it in to show it in the hero.

## Add a project (about 2 minutes)

1. Put one or more screenshots in `src/assets/projects/<project-name>/` (PNG or JPG; Astro converts them to WebP automatically).
2. Create `src/content/projects/<project-name>.md`:

```markdown
---
title: My new project
summary: One or two sentences on what it does and for whom.
type: website          # web-app | mobile-app | website | tool | game | bot | other
device: browser        # browser (window frame) | phone (up to 3 phone mockups: cover + gallery)
status: live           # live | wip | archived
year: 2027
order: 2               # lower shows first
featured: false        # true = large two-column card (every other one flips sides)
cover: ../../assets/projects/my-new-project/cover.png
coverAlt: What the screenshot shows
tech: [HTML, CSS, JavaScript]
highlights:
  - Something you are proud of.
  - Another one.
links:
  live: https://...
  repo: https://github.com/ledesmanicolas05/...
  download: https://...  # optional: APK or store link ("Descargar" button)
accent: '#4f8cff'      # optional: the project's own color
---
```

3. `git add . && git commit -m "Add project" && git push` — GitHub Actions rebuilds and publishes the site in about a minute.

Every field is validated by `src/content.config.ts`: if something is missing or misspelled, `npm run build` tells you exactly which file and field.

## Structure

```
src/
├── content/projects/     one .md per project
├── content.config.ts     project fields schema
├── data/profile.ts       your personal info
├── assets/projects/      project screenshots
├── components/           Nav, Hero, About, Projects, ProjectCard, Stack, Contact, Icon
├── layouts/Layout.astro  <head>, SEO tags, scroll animations
├── pages/index.astro     the page (just puts the sections together)
└── styles/global.css     colors, fonts, buttons
```

Colors and fonts are CSS variables at the top of `src/styles/global.css` (`--accent` is the orange).

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
One-time setup in the repo: **Settings → Pages → Source: GitHub Actions**.

### Custom domain (optional)

Buy a domain, add `public/CNAME` containing it (e.g. `nicolasledesma.dev`), point the DNS to GitHub Pages, and change `site` in `astro.config.mjs`.
