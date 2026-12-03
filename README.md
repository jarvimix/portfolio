# Portfolio: Miro Järvinen

Personal portfolio for a 2027 internship in flight, ground segment or embedded software.
Static site built with [Astro](https://astro.build), published with GitLab Pages.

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

| What | Where |
|---|---|
| Project pages (text, numbers, tags) | `src/content/projects/*.md` |
| Smaller projects and coursework | `src/data/coursework.ts` |
| Name, email, links, site description | `src/site.ts` |
| About page and skills with evidence | `src/pages/about.astro` |
| OBC architecture diagram | `src/components/figures/ObcArchitecture.astro` |
| Colours, fonts, spacing | `src/styles/global.css` |
| CV | `public/cv.pdf`: the CV buttons appear only when this file exists |

## Content rules

1. Numbers and claims come only from `Tyonhaku/03_Projektit.md` in the vault. When a number changes,
   update it there first, then here, then the CV and LinkedIn.
2. No links to private repositories (ground station before approval, Vespera, sports analytics).
3. No phone number on the site; it belongs only in the CV PDF.
4. Team projects state my own part and mention the team.
5. Defence Forces: general level only.
6. Ongoing work uses the present tense ("Building"); finished work the past ("Built").
7. No placeholders such as `[x]` on the page: say what is in progress instead.

## Publishing

`.gitlab-ci.yml` builds on merge requests and publishes `dist/` to GitLab Pages from the default
branch. The base path is read from `CI_PAGES_URL`, so the site works under
`jarvimix.gitlab.io/portfolio/` and later under a custom domain without code changes.
