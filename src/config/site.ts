/* Site-wide commerce configuration: currency, locale, timezone, cities. */

export const site = {
  name: 'VERDANT',
  url: 'https://jawadiftikhar-dev.github.io/verdant-free-ecommerce-template/',
  repoUrl: 'https://github.com/jawadiftikhar-dev/verdant-free-ecommerce-template',
  developer: {
    name: 'Jawad Iftikhar',
    site: 'https://www.jawadiftikhar.com',
    contact: 'https://www.jawadiftikhar.com#contact',
    projects: 'https://www.jawadiftikhar.com/projects',
    email: 'hello@jawadiftikhar.com',
    whatsapp: '+923076987496',
  },
  currency: {
    code: 'PKR',
    symbol: 'Rs.',
    locale: 'en-PK',
  },
  timezone: 'Asia/Karachi',
  locale: 'en-PK',
  freeShippingThreshold: 8000,
  defaultTheme: 'system' as const,
  productsPerPage: 12,
  supportHours: 'Mon–Sat, 9:00–18:00 (PKT)',
};

export const pakistaniCities = [
  'Islamabad',
  'Rawalpindi',
  'Lahore',
  'Karachi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Quetta',
] as const;

export const phoneExample = '+92 300 1234567';

export type MegaNavKey = 'shop' | 'collections' | 'guides';

interface NavLinkConfig {
  label: string;
  href: string;
  mega?: MegaNavKey;
}

export const navLinks: NavLinkConfig[] = [
  { label: 'Shop', href: '/shop', mega: 'shop' },
  { label: 'Collections', href: '/collections', mega: 'collections' },
  { label: 'Plant Finder', href: '/plant-finder' },
  { label: 'Care Guides', href: '/plant-care-guides', mega: 'guides' },
  { label: 'Our Story', href: '/about' },
];
