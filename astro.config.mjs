// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Public URL of the site (GitHub Pages user site). Change it if you add a custom domain.
  site: 'https://ledesmanicolas05.github.io',
  // Spanish at /, English at /en/.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
