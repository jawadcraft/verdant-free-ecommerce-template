/**
 * Prefix a public asset path with the deployment base.
 *
 * Vite serves the site from `/` locally and from `/<repo>/` on GitHub Pages
 * project sites. Data files store paths such as `/images/products/x.webp`,
 * so every rendered image goes through this helper.
 */
export const asset = (path?: string): string => {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
};

/** Absolute URL for structured data and share cards. */
export const assetUrl = (path?: string): string => {
  if (!path) return '';
  if (/^https?:/.test(path)) return path;
  return `${window.location.origin}${asset(path)}`;
};
