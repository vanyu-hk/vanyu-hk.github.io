// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import retiredPostIds from './src/data/retired-posts.json' with { type: 'json' };

// Empty archives keep their URLs. Use the rendered robots directive so a
// newly populated column or tag returns to the sitemap on the next build.
function isPublicArchive(page) {
  const { pathname } = new URL(page);
  if (!/^\/(columns|tags)\/[^/]+\/$/.test(pathname)) return true;
  const html = readFileSync(new URL(`./dist${pathname}index.html`, import.meta.url), 'utf8');
  return !/<meta\b[^>]*name="robots"[^>]*content="noindex/i.test(html);
}

export default defineConfig({
  site: 'https://vanyu-hk.github.io',
  integrations: [
    sitemap({
      filter: (page) =>
        isPublicArchive(page) &&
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
