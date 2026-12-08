import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [
      react(),
      {
        name: 'og-absolute-url',
        transformIndexHtml(html) {
          let url = process.env.VITE_PUBLIC_SITE_URL || env.VITE_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'http://localhost:4173';
          url = /^https?:\/\//i.test(url) ? url : `https://${url}`;
          return html.replaceAll('__SITE_URL__', url.replace(/\/$/, ''));
        },
      },
    ],
  };
});
