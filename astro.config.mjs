import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Trên Vercel, tên miền chính được lấy tự động. Có tên miền khác thì đặt biến SITE_URL.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : 'http://localhost:4321');

/**
 * Mỗi lệnh dùng cache Vite riêng. Nếu dùng chung, `astro build` ghi React bản production vào cache
 * và `astro dev` đọc phải sẽ báo "jsxDEV is not a function", làm mất khối 3D.
 */
const separateCache = {
  name: 'separate-vite-cache',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => {
      updateConfig({ vite: { cacheDir: `node_modules/.vite/${command}` } });
    },
  },
};

export default defineConfig({
  site,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [separateCache, react()],
  vite: { plugins: [tailwindcss()] },
});
