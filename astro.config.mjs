// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Địa chỉ xuất bản do GitHub Actions truyền vào (xem .github/workflows/deploy.yml).
// Chạy trên máy: mặc định là gốc '/'.
export default defineConfig({
  site: process.env.SITE_URL || 'https://phuongltfis-design.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
});
