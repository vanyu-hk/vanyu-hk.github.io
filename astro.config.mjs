// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vanyu-hk.github.io',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search/') &&
        !page.includes('/tools/subscription-converter/') &&
        !/\/404(\.html|\/)?$/.test(page),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
