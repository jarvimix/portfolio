// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from the root of the custom domain: canonical URLs, OpenGraph and the
// sitemap are all built from `site`.
export default defineConfig({
  site: 'https://mirojarvinen.com',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
