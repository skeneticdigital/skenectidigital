import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import dotenv from 'dotenv';
import { defineConfig, type Plugin } from 'vite';
import enquiryHandler from './api/enquiry.ts';
import internshipHandler from './api/internship.ts';
import adminAuthHandler from './api/admin-auth.ts';
import blogsHandler from './api/blogs.ts';
import blogCategoriesHandler from './api/blog-categories.ts';
import blogImagesHandler from './api/blog-images.ts';
import sitemapHandler from './api/sitemap.ts';

dotenv.config({ quiet: true });

function localApiPlugin(): Plugin {
  return {
    name: 'skenetic-local-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', (req, res) => {
        void enquiryHandler(req, res);
      });
      server.middlewares.use('/api/internship', (req, res) => {
        void internshipHandler(req, res);
      });
      server.middlewares.use('/api/admin-auth', (req, res) => {
        void adminAuthHandler(req, res);
      });
      server.middlewares.use('/api/blogs', (req, res) => {
        void blogsHandler(req, res);
      });
      server.middlewares.use('/api/blog-categories', (req, res) => {
        void blogCategoriesHandler(req, res);
      });
      server.middlewares.use('/api/blog-images', (req, res) => {
        void blogImagesHandler(req, res);
      });
      server.middlewares.use('/api/sitemap', (req, res) => {
        void sitemapHandler(req, res);
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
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
