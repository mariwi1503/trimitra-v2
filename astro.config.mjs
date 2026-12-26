import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alamat domain dipakai untuk canonical, sitemap, dan gambar pratinjau.
export default defineConfig({
  site: 'https://www.trimitra-teknologi.co.id',
  integrations: [sitemap()],
});
