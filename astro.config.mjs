// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO (GĐ7): đổi `site` thành địa chỉ thật trên Cloudflare Pages.
export default defineConfig({
  site: 'https://portfolio-phuongle.pages.dev',
  integrations: [sitemap()],
});
