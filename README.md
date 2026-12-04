# Portfolio: Miro Järvinen

Personal portfolio for a 2027 internship in flight, ground segment or embedded software.
Static site built with [Astro](https://astro.build), published with GitHub Pages at
https://mirojarvinen.com.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type check + static build into dist/
npm run preview   # serve dist/ locally
npm run images    # regenerate public/og.png and apple-touch-icon.png
```

Requires Node 22.23 or newer.

## Where things live

The site is one long page (`src/pages/index.astro`): hero, projects, experience and education,
about, contact. A sticky menu jumps to the sections. There are no sub-pages.

| What | Where |
|---|---|
| Projects (problem, build points, results, what's next) | `src/content/projects/*.md`, frontmatter only |
| Which projects get a full-width section | `featured: true` in the project file |
| Smaller projects and coursework | `src/data/coursework.ts` |
| Experience and education timeline | `src/data/timeline.ts` |
| Hero, about and contact text | `src/pages/index.astro` |
| Name, email, links, site description | `src/site.ts` |
| Diagrams (OBC, ground station, CBCT) | `src/components/figures/` |
| Colours, fonts, spacing, diagram styles | `src/styles/global.css` |
| CV | `public/cv.pdf`: the CV buttons appear only when this file exists |

## Content rules

1. Numbers and claims come only from `Tyonhaku/03_Projektit.md` in the vault. When a number changes,
   update it there first, then here, then the CV and LinkedIn.
2. No links to private repositories (Vespera, sports analytics). The ground station repository is public since December 2026.
3. No phone number on the site; it belongs only in the CV PDF.
4. Team projects state my own part and mention the team.
5. Defence Forces: general level only.
6. Ongoing work uses the present tense ("Building"); finished work the past ("Built").
7. No placeholders such as `[x]` on the page: say what is in progress instead.
8. Long write-ups belong in future Notes articles; the page keeps one sentence, three points and the result.
9. A number and its unit never break across lines: write `868\u00a0MHz` in Markdown and TS strings
   (double-quoted in YAML) and `868&nbsp;MHz` in Astro markup.

## Publishing

`.github/workflows/deploy.yml` type checks, builds and publishes `dist/` to GitHub Pages on every
push to `main` (withastro/action + actions/deploy-pages). The site is served from the root of
https://mirojarvinen.com (`site` in `astro.config.mjs`, domain in `public/CNAME`).

One-time setup in the GitHub repo: Settings → Pages → Source: GitHub Actions, and custom domain
`mirojarvinen.com` with HTTPS enforced. DNS: apex A/AAAA records to GitHub Pages, or `www` as a
CNAME to `jarvimix.github.io`.
