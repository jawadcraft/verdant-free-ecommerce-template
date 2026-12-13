import { useEffect } from 'react';

interface SeoInput {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
  jsonLd?: Record<string, unknown>;
}

const setMeta = (selector: string, attrs: Record<string, string>) => {
  let el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!el) {
    const tag = selector.includes('link') ? 'link' : 'meta';
    el = document.createElement(tag) as HTMLMetaElement | HTMLLinkElement;
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
};

/** Prefix a root-relative path with the deployment base (e.g. GitHub Pages project path). */
const withBase = (path: string, origin: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${base}${clean}`;
};

/** Lightweight document-head management for the SPA. */
export const useSeo = ({ title, description, canonicalPath, image, type = 'website', jsonLd }: SeoInput) => {
  useEffect(() => {
    const origin = window.location.origin;
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const current = window.location.pathname.startsWith(base)
      ? window.location.pathname.slice(base.length) || '/'
      : window.location.pathname;
    const url = withBase(canonicalPath ?? current, origin);

    document.title = title;
    setMeta('meta[name="description"]', { name: 'description', content: description });
    setMeta('link[rel="canonical"]', { rel: 'canonical', href: url });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    if (image) {
      const imageUrl = image.startsWith('http') ? image : withBase(image, origin);
      setMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
      setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });
    }
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });

    const scriptId = 'verdant-jsonld';
    document.getElementById(scriptId)?.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = scriptId;
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, image, type, jsonLd]);
};
