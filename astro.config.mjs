import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// 배포 주소가 정해지면 환경변수 SITE_URL로 넣습니다 (사이트맵과 canonical 주소에 쓰여요).
const site = process.env.SITE_URL ?? 'https://alcong.example';

export default defineConfig({
  site,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: { format: 'directory' },
});
