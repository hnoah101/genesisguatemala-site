import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const draft = process.env.PUBLIC_DRAFT !== 'false';

export default defineConfig({
  site: 'https://www.genesisguatemala.org',
  trailingSlash: 'always',
  integrations: draft
    ? []
    : [
        sitemap({
          filter: (page) => !/\/(thank-you|gracias)\/$/.test(page),
        }),
      ],
});
