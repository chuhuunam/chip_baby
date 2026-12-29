import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['art/*', 'audio/**/*', 'icon.svg'],
      workbox: { globPatterns: ['**/*.{js,css,html,png,jpg,svg,woff2,mp3}'], maximumFileSizeToCacheInBytes: 5_000_000 },
      manifest: {
        name: 'ChipBaby',
        short_name: 'ChipBaby',
        description: 'Học vui, khám phá lớn lên mỗi ngày',
        lang: 'vi',
        orientation: 'landscape',
        display: 'fullscreen',
        background_color: '#bfe6ff',
        theme_color: '#4ea8ff',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      }
    })
  ]
});
