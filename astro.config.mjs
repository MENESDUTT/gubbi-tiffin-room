import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The live address. Canonical links, the sitemap, robots.txt and the
  // structured data are all built from it, so change it before going live.
  site: 'https://gubbi-tiffin-room.pages.dev',

  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap()],

  // Keep every style and script in its own file instead of inside the HTML.
  // The security policy in public/_headers blocks inline code.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
