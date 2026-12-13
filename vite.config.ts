import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {renderSeoHead, renderStructuredData, SEO_PAGES} from './src/lib/seo.ts';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'generate-route-seo-html',
        apply: 'build',
        closeBundle(): void {
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const indexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) return;

          const template = fs.readFileSync(indexPath, 'utf8');
          for (const pathname of Object.keys(SEO_PAGES).filter(
            (route) => route !== '/404'
          )) {
            const html = template
              .replace('<!-- ROUTE_SEO -->', renderSeoHead(pathname))
              .replace(
                '<!-- ROUTE_SCHEMA -->',
                `<script id="structured-data" type="application/ld+json">${renderStructuredData(pathname)}</script>`
              );
            if (pathname === '/') {
              fs.writeFileSync(indexPath, html);
            } else {
              const routeDir = path.resolve(distDir, pathname.slice(1));
              fs.mkdirSync(routeDir, {recursive: true});
              fs.writeFileSync(path.resolve(routeDir, 'index.html'), html);
            }
          }

          const notFoundHtml = template
            .replace('<!-- ROUTE_SEO -->', renderSeoHead('/404'))
            .replace(
              '<!-- ROUTE_SCHEMA -->',
              `<script id="structured-data" type="application/ld+json">${renderStructuredData('/404')}</script>`
            );
          fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/motion')) return 'motion';
            if (id.includes('node_modules/lucide-react')) return 'icons';
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
