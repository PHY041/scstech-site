import { defineConfig } from 'astro/config';

// SITE_BASE is only set by the GitHub Pages backup build (/scstech-site/). Production www.scsbelt.com builds at /.
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: 'https://www.scsbelt.com',
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
