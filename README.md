<div align="center">

# VERDANT - Free React eCommerce Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/verdant-free-ecommerce-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/verdant-free-ecommerce-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/verdant.html](https://docs.jawadiftikhar.com/docs/verdant.html) - setup, customisation, deployment and connecting real data.

**A premium, open-source eCommerce website template for plant nurseries and botanical stores.**  
Built with React, TypeScript and vanilla CSS. Free to download, fork and customize.

[Live Demo](https://verdant.jawadiftikhar.com/) · [Source Code](https://github.com/jawadcraft/verdant-free-ecommerce-template) · [Hire the Developer](https://www.jawadiftikhar.com#contact)

![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f)
![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/React-19-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![No Tailwind](https://img.shields.io/badge/styling-vanilla%20CSS-a9563c)

[![VERDANT storefront](docs/screenshots/hero.jpg)](https://verdant.jawadiftikhar.com/)

</div>

---

## Looking for a free eCommerce website to download?

VERDANT is a complete, production-shaped **free eCommerce website template** you can download, run and make your own. It is a single-brand storefront (not a marketplace) for a plant nursery, botanical shop or any lifestyle retailer that wants an editorial, premium feel.

- **100% free and open source** under the MIT license.
- **No UI framework** - hand-written CSS with design tokens, so nothing fights your brand.
- **Complete experience** - storefront, product catalog, search, filters, cart, checkout, customer dashboard and admin console.
- **SEO-ready** - per-page titles, descriptions, canonicals, Open Graph, JSON-LD, `robots.txt`, `llms.txt` and a generated 103-URL sitemap.
- **GitHub Pages ready** - a deployment workflow is included.

## Live demo

| | |
|---|---|
| Storefront | <https://verdant.jawadiftikhar.com/> |
| Admin console | <https://verdant.jawadiftikhar.com/admin> (demo passcode: `verdant`) |
| Customer account | <https://verdant.jawadiftikhar.com/account> |

<div align="center">
  <img src="docs/screenshots/mega-menu.jpg" alt="Mega menu navigation" width="49%" />
  <img src="docs/screenshots/search.jpg" alt="Search command palette" width="49%" />
</div>

## Features

**Storefront**
- Editorial homepage with a layered hero, mega-menu navigation and curated sections
- 50 products across 7 departments: indoor plants, outdoor plants, flowering plants, succulents & cacti, pots & planters, gardening supplies, plant care
- 14 curated collections and 20 plant-care guides
- Shop with URL-synced filters, sorting and pagination
- Product detail pages with gallery, lightbox, care matrix, related products and guide links
- Plant Finder discovery tool, wishlist, comparison, recently viewed
- Global search command palette (`Ctrl/⌘ K`) with recent and trending searches
- Cart drawer, cart page, coupons, shipping estimates and validated checkout
- Demo orders, order confirmation and tracking timeline

**Customer dashboard**
- Overview, orders, order details, tracking, addresses, saved payment methods, wishlist, reviews, returns, support, profile, security and settings

**Admin console**
- Dashboard with Recharts analytics, best sellers and low-stock alerts
- Product CRUD, categories, collections, orders, customers, inventory, reviews
- Coupons, discounts, banners, care guides, marketing, analytics, CSV reports and store settings

**Engineering**
- React 19 + TypeScript (strict) + React Router 7
- Zustand stores with `localStorage` persistence
- React Hook Form + Zod validation
- Framer Motion with `prefers-reduced-motion` support
- Route-level code splitting
- Responsive from 360px to 1920px, light and dark themes
- Accessible landmarks, labels, focus states and keyboard-friendly dialogs

## Tech stack

| Concern | Choice |
|---|---|
| UI | React 19 + TypeScript |
| Routing | React Router DOM 7 |
| Styling | Vanilla CSS with custom properties |
| State | Zustand |
| Forms | React Hook Form + Zod |
| Motion | Framer Motion |
| Icons | Lucide React |
| Charts | Recharts |
| Build | Vite 8 |
| Deployment | GitHub Pages (GitHub Actions) |

## Quick start

```bash
git clone https://github.com/jawadcraft/verdant-free-ecommerce-template.git
cd verdant-free-ecommerce-template
npm install
npm run dev
```

Open <http://localhost:5173>.

```bash
npm run build     # typecheck + production build
npm run preview   # preview the production build
npm run lint      # oxlint
npm run sitemap   # regenerate public/sitemap.xml from the catalog
```

## Deploy to GitHub Pages

This repository ships with `.github/workflows/deploy.yml`.

1. Fork or push the project to your own GitHub repository.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow builds and deploys automatically.
4. Your site appears at `https://<username>.github.io/<repository>/`.

If you deploy to a GitHub Pages **project path** without a custom domain, set `VITE_BASE_PATH=/<repository>/` in the workflow environment. The app reads `import.meta.env.BASE_URL` for routing and image paths, so subpath deployments work out of the box. This demo is served from the root of `verdant.jawadiftikhar.com`, so no base path is needed. Deep links are handled by the generated `404.html` fallback.

## Customize it

| What | Where |
|---|---|
| Brand name, contact, social links | `src/config/brand.ts` |
| Currency, timezone, cities, nav | `src/config/site.ts` |
| Shipping and payment rules | `src/config/shipping.ts`, `src/config/payments.ts` |
| Colors, light and dark themes | `src/styles/themes.css` |
| Type, spacing, radii, motion | `src/styles/variables.css` |
| Products, categories, collections | `src/data/` |
| Care guides | `src/data/guides/` |

Business settings can also be changed at runtime in **Admin → Settings**.

## SEO included

- Unique titles, meta descriptions and canonical URLs per page
- Open Graph and Twitter cards with a dedicated share image
- JSON-LD for the website, the free template offer and per-page products, articles and store data
- Semantic headings, breadcrumbs, descriptive URLs and alt text
- `public/robots.txt`, `public/llms.txt` and a generated `public/sitemap.xml` (103 URLs)
- Static HTML entries for every sitemap route, so GitHub Pages answers deep links with HTTP 200 instead of 404
- Static metadata, canonical and structured data in `index.html` for crawlers that do not run JavaScript

For best search visibility after deployment, add the live URL to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit the sitemap.

## Project structure

```text
src/
  components/   common, home, layout, products, ui, admin, cart
  config/       brand, site, payments, shipping
  data/         products (50), categories, collections, guides (20), demo seeds
  hooks/        SEO, catalogue filters, UI utilities
  pages/        storefront, account, admin
  services/     app service helpers
  stores/       Zustand cart, catalog, orders, reviews, auth, lists, theme...
  styles/       variables, themes, base, components, pages, account, admin
  types/        shared domain models
  utils/        formatting, cart maths, validation, asset paths
scripts/
  generate-sitemap.mjs
.github/workflows/deploy.yml
```

## Demo scope

Checkout, orders, reviews, inventory and admin edits are stored in the browser. No payment is processed and nothing is transmitted. Real authentication, payments, order persistence, email/SMS and logistics require backend integrations - see `src/config/payments.ts` and the notices in the UI.

## Want this customized - or a completely new website?

I build premium websites and full-stack products. If you want this template turned into **your** brand, need **full integrations** (payments, auth, CMS, dashboards), a **premium custom design**, or an entirely new website, you can hire me:

- **Hire / contact:** <https://www.jawadiftikhar.com#contact>
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+923076987496](https://wa.me/923076987496)
- **All projects:** <https://www.jawadiftikhar.com/projects>

## License

MIT © 2026 [Jawad Iftikhar](https://www.jawadiftikhar.com). Free to use, modify and distribute with attribution.

Plant care content is general horticultural information, not professional diagnosis. Pet-safety notes are labelled as verified, toxic or unverified - always consult a veterinarian.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Verdant and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
