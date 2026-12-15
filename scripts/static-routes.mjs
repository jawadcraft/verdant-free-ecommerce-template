import fs from 'node:fs';
import path from 'node:path';

/**
 * GitHub Pages serves 404 for unknown paths, even though the SPA would render.
 * This copies the built index.html into a folder per sitemap route, so every
 * product, collection and guide URL answers with HTTP 200.
 *
 * Runs after `vite build` in CI. Requires public/sitemap.xml (npm run sitemap).
 */
const root = process.cwd();
const dist = path.join(root, 'dist');
const sitemapPath = path.join(root, 'public', 'sitemap.xml');

if (!fs.existsSync(path.join(dist, 'index.html')) || !fs.existsSync(sitemapPath)) {
  console.error('Missing dist/index.html or public/sitemap.xml');
  process.exit(1);
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const template = fs.readFileSync(path.join(dist, 'index.html'));
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https?:\/\/[^/]+/, ''))
  .filter((p) => p && p !== '/');

let count = 0;
for (const route of new Set(paths)) {
  const dir = path.join(dist, route.replace(/^\//, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), template);
  count += 1;
}

console.log(`Wrote ${count} static route entries`);
