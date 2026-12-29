import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Automatically adapts for both `<username>.github.io` and project subpaths
// when built via the included GitHub Actions workflow.
const site = process.env.SITE_URL || 'https://mhusama.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
