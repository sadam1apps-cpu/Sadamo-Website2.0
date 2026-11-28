import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface StaticPageSeo {
  route: string;
  title: string;
  description: string;
}

const STATIC_GITHUB_PAGES: StaticPageSeo[] = [
  {
    route: 'about',
    title: 'About STech Global, LDA – Pemba ICT & Energy',
    description:
      'Learn about STech Global, LDA in Pemba, Cabo Delgado: verified NUIT/NUEL licensing, technical focus, and UN 2030 sustainability commitments.',
  },
  {
    route: 'services',
    title: 'Services & SCM Supply – STech Global, LDA Pemba',
    description:
      'Explore fiber optics, solar energy, CCTV security, cloud software, and 5 registered SCM supply categories from STech Global, LDA in Pemba.',
  },
  {
    route: 'why-choose-us',
    title: 'Why Choose Us & Team – STech Global, LDA Pemba',
    description:
      'Meet the STech Global, LDA engineering team in Pemba and discover why organizations trust our punctual, secure, and tailored ICT delivery.',
  },
  {
    route: 'contact',
    title: 'Contact & Request a Quote – STech Global, LDA',
    description:
      'Contact STech Global, LDA in Pemba (+258 842879960), view NUIT/NUEL registration data, or request a tailored quote and project proposal.',
  },
];

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [
      react(),
      tailwindcss(),
      // Generates SEO-ready static HTML entry pages for GitHub Pages routing
      // (/about, /services, /why-choose-us, /contact) alongside 404.html.
      {
        name: 'github-pages-seo-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');

          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }

          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
          const baseTitle = 'STech Global, LDA – IT, Solar &amp; Supply in Pemba';
          const baseDescription =
            'STech Global, LDA delivers fiber networks, solar power, CCTV, managed cloud, custom software, and licensed SCM supply in Pemba. Request a quote today.';

          // Generate per-route HTML files with route-specific SEO tags (HTTP 200 on GitHub Pages)
          for (const page of STATIC_GITHUB_PAGES) {
            const canonical = `https://stech-global.com/${page.route}`;
            const routeHtml = baseHtml
              .replaceAll(baseTitle, page.title)
              .replaceAll(baseDescription, page.description)
              .replaceAll('https://stech-global.com/"', `${canonical}"`);

            const routeDir = path.join(distDir, page.route);
            fs.mkdirSync(routeDir, {recursive: true});
            fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml);
          }

          // Fallback 404.html for deep links on GitHub Pages
          fs.writeFileSync(path.join(distDir, '404.html'), baseHtml);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
