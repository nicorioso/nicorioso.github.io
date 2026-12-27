import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// En CI, deploy.yml rellena ambas variables con lo que indica GitHub Pages, así
// funciona igual en la raíz, bajo una subruta o con dominio propio. Fuera de CI se
// usa el dominio principal.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://nicorioso.github.io',
  base: process.env.BASE_PATH || '/',
  i18n: { locales: ['en', 'es'], defaultLocale: 'en' },
  integrations: [preact()],
});
