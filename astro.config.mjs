import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pepeyaevents.com',
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  vite: {
    build: { cssMinify: 'lightningcss' }
  }
});
