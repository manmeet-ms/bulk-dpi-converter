import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [   tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
        react(),
        tailwindcss(),
        VitePWA({
            strategies: 'injectManifest',
            srcDir: 'src',
            filename: 'sw.js',
            registerType: 'prompt',
            injectRegister: false,

            manifest: {
                name: 'bulkdpiconverter',
                short_name: 'bulkdpiconverter',
                description: 'bulkdpiconverter',
                theme_color: '#ffffff',

                icons: [
                    {
                        src: 'pwa-64x64.png',
                        sizes: '64x64',
                        type: 'image/png',
                    },
                    {
                        src: 'pwa-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                    },
                    {
                        src: 'pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                    },
                    {
                        src: 'maskable-icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'maskable',
                    },
                ],
            },

            injectManifest: {
                globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
            },

            devOptions: {
                enabled: false,
                navigateFallback: 'index.html',
                suppressWarnings: false,
                type: 'module',
            },
        }),
    ], resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
