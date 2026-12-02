import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import dotenv from 'dotenv';

import enquiryHandler from './api/enquiry.ts';
import internshipHandler from './api/internship.ts';
import adminAuthHandler from './api/admin-auth.ts';
import blogsHandler from './api/blogs.ts';
import blogCategoriesHandler from './api/blog-categories.ts';
import blogImagesHandler from './api/blog-images.ts';
import sitemapHandler from './api/sitemap.ts';
import blogSeoHandler from './api/blog-seo.ts';

dotenv.config({ quiet: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, 'dist');

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Trust proxy (Render terminates SSL at the load balancer)
app.set('trust proxy', 1);

// CORS headers for cross-origin frontend (e.g. skeneticdigital.com -> Render API)
const ALLOWED_ORIGINS = new Set([
  'https://skeneticdigital.com',
  'https://www.skeneticdigital.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

// 301 SEO Redirects (preserving old URLs)
const REDIRECTS: Record<string, string> = {
  '/about': '/about-us-3/',
  '/about/': '/about-us-3/',
  '/about-us': '/about-us-3/',
  '/about-us/': '/about-us-3/',
  '/contact': '/contact-us/',
  '/contact/': '/contact-us/',
  '/internship': '/careers/internship/',
  '/internship/': '/careers/internship/',
  '/billing-software': '/retail-pos/',
  '/billing-software/': '/retail-pos/',
  '/billing': '/retail-pos/',
  '/billing/': '/retail-pos/',
};

app.use((req, res, next) => {
  const target = REDIRECTS[req.path.toLowerCase()];
  if (target) {
    res.redirect(301, target);
    return;
  }
  next();
});

// Health check endpoint for Render
app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true, service: 'skenetic-digital' });
});

// Dynamic XML Sitemap (includes published blogs)
app.get('/sitemap.xml', (req, res) => {
  void sitemapHandler(req, res);
});
app.all('/api/sitemap', (req, res) => {
  void sitemapHandler(req, res);
});

// Backend API Routes
app.all('/api/enquiry', (req, res) => {
  void enquiryHandler(req, res);
});
app.all('/api/internship', (req, res) => {
  void internshipHandler(req, res);
});
app.all('/api/admin-auth', (req, res) => {
  void adminAuthHandler(req, res);
});
app.all('/api/blogs', (req, res) => {
  void blogsHandler(req, res);
});
app.all('/api/blog-categories', (req, res) => {
  void blogCategoriesHandler(req, res);
});
app.all('/api/blog-images', (req, res) => {
  void blogImagesHandler(req, res);
});

// Server-side SEO metadata injection for individual blog articles
app.get('/blogs/:slug', (req, res) => {
  req.url = `/api/blog-seo?slug=${encodeURIComponent(req.params.slug)}`;
  void blogSeoHandler(req, res);
});
app.get('/blogs/:slug/', (req, res) => {
  req.url = `/api/blog-seo?slug=${encodeURIComponent(req.params.slug)}`;
  void blogSeoHandler(req, res);
});

// Serve static Vite build assets
app.use(
  express.static(distDir, {
    index: 'index.html',
    maxAge: '7d',
  })
);

// SPA Fallback: route all other paths to index.html (prevents 404 on refresh / new tab)
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Skenetic Digital server running on http://0.0.0.0:${PORT}`);
});
