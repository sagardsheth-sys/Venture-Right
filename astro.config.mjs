// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL in your host's environment settings once you have a domain
// (for example https://www.ventureright.com). It is used for canonical links.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'static',
});
