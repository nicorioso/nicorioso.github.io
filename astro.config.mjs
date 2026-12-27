import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// En CI, deploy.yml rellena ambas variables con lo que indica GitHub Pages, así
// funciona igual en usuario.github.io, en usuario.github.io/repo o con dominio propio.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  integrations: [preact()],
});
