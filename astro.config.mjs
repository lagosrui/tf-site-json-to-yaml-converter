import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import config from './site.config.js';

export default defineConfig({
  site: config.siteUrl,
  integrations: [sitemap()],
  output: 'static',
});
