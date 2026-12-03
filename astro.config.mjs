// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitLab CI sets CI_PAGES_URL (e.g. https://jarvimix.gitlab.io/portfolio).
// Its origin becomes `site` and its path becomes `base`, so the same code works
// under a project path, a unique Pages domain or, later, a custom domain.
// Locally the site is served from the root.
const pagesUrl = process.env.CI_PAGES_URL ? new URL(process.env.CI_PAGES_URL) : null;

export default defineConfig({
  site: pagesUrl?.origin ?? 'https://jarvimix.gitlab.io',
  base: pagesUrl?.pathname ?? '/',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
