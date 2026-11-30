import { defineConfig } from 'astro/config';

// 站点地址可用环境变量覆盖，部署到别的域名或子路径时改这里
export default defineConfig({
  site: process.env.SITE_URL || 'https://mikaphone.com',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
});
