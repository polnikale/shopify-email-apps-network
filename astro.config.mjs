// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  site: 'https://www.shopifyemailmarketingapps.com',
  integrations: [tailwind()],
  adapter: vercel(),
});
