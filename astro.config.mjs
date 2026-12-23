// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import retiredPostIds from './src/data/retired-posts.json' with { type: 'json' };

export default defineConfig({
  site: 'https://vanyu-hk.github.io',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search/') &&
        !page.includes('/tools/subscription-converter/') &&
        !retiredPostIds.some(id => new URL(page).pathname === `/posts/${id}/`) &&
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
