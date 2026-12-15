// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Smartypants uses English curly quotes; the rest of the copy uses straight ones.
  markdown: { smartypants: false },
  integrations: [tailwind(), sitemap()],
  // The stylesheet is small; inlining it removes the only render-blocking request.
  build: { inlineStylesheets: 'always' },
  site: 'https://mathiasjakobsen.dk',
});
