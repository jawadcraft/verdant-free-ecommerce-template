import fs from 'node:fs';
import path from 'node:path';

/**
 * Builds public/sitemap.xml from the catalog source files.
 * Run with: npm run sitemap
 */
const SITE = 'https://jawadiftikhar-dev.github.io/verdant-free-ecommerce-template';
const root = process.argv[2] ?? process.cwd();

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const slugs = (file) => [...read(file).matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);

const productSlugs = [
  'indoor',
  'outdoor',
  'flowering',
  'succulents',
  'supplies',
].flatMap((name) => slugs(`src/data/products/${name}.ts`));

const categorySlugs = slugs('src/data/categories.ts');
const collectionSlugs = slugs('src/data/collections.ts');
const guideSlugs = ['essentials', 'practice'].flatMap((name) => slugs(`src/data/guides/${name}.ts`));

const entries = [
  ['/', '1.0', 'weekly'],
  ['/shop', '0.9', 'weekly'],
  ['/collections', '0.8', 'weekly'],
  ['/plant-finder', '0.8', 'monthly'],
  ['/plant-care-guides', '0.8', 'weekly'],
  ['/about', '0.6', 'monthly'],
  ['/contact', '0.6', 'yearly'],
  ['/faq', '0.5', 'yearly'],
  ['/shipping', '0.4', 'yearly'],
  ['/returns', '0.4', 'yearly'],
  ['/privacy', '0.3', 'yearly'],
  ['/terms', '0.3', 'yearly'],
  ...categorySlugs.map((slug) => [`/category/${slug}`, '0.7', 'weekly']),
  ...collectionSlugs.map((slug) => [`/collections/${slug}`, '0.7', 'weekly']),
  ...productSlugs.map((slug) => [`/product/${slug}`, '0.6', 'monthly']),
  ...guideSlugs.map((slug) => [`/plant-care-guides/${slug}`, '0.6', 'monthly']),
];

const unique = [...new Map(entries.map((entry) => [entry[0], entry])).values()];

const body = unique
  .map(
    ([loc, priority, changefreq]) => `  <url>
    <loc>${SITE}${loc}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
console.log(`Wrote public/sitemap.xml with ${unique.length} URLs`);
