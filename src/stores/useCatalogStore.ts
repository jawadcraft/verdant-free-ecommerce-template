import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AdminSettings,
  Banner,
  Category,
  Collection,
  Coupon,
  Discount,
  PlantCareGuide,
  Product,
} from '../types';
import { seedProducts } from '../data/products';
import { categories as seedCategories } from '../data/categories';
import { collections as seedCollections } from '../data/collections';
import { seedGuides } from '../data/guides';
import { seedCoupons } from '../data/coupons';
import { brand } from '../config/brand';
import { site } from '../config/site';
import { uid } from '../utils/format';

export const defaultSettings: AdminSettings = {
  brandName: brand.name,
  tagline: brand.suffix,
  supportEmail: brand.supportEmail,
  supportPhone: brand.phone,
  whatsapp: brand.whatsapp,
  address: brand.address,
  freeShippingThreshold: site.freeShippingThreshold,
  codEnabled: true,
  livePlantDelivery: 'Islamabad, Rawalpindi, Lahore and Karachi (demo coverage)',
  timezone: site.timezone,
  currency: site.currency.code,
  instagram: brand.social.instagram,
  facebook: brand.social.facebook,
  pinterest: brand.social.pinterest,
  announcement: 'Complimentary standard delivery on orders over Rs. 8,000',
};

const seedDiscounts: Discount[] = [
  { id: 'disc-1', name: 'Winter greenery edit', scope: 'All indoor plants', type: 'percent', value: 10, active: true },
  { id: 'disc-2', name: 'Planter pairing', scope: 'Pots & planters', type: 'fixed', value: 300, active: false },
];

const seedBanners: Banner[] = [
  {
    id: 'ban-1',
    title: 'The Living Collection',
    subtitle: 'A considered nursery for homes that want to feel alive.',
    ctaLabel: 'Shop plants',
    ctaHref: '/shop',
    image: '/images/hero/hero-campaign.webp',
    placement: 'homepage',
    active: true,
  },
  {
    id: 'ban-2',
    title: 'Complimentary delivery over Rs. 8,000',
    subtitle: 'Standard delivery within our listed cities.',
    ctaLabel: 'Delivery details',
    ctaHref: '/shipping',
    image: '/images/hero/hero-campaign.webp',
    placement: 'announcement',
    active: true,
  },
  {
    id: 'ban-3',
    title: 'The winter care edit',
    subtitle: 'Slower growth, softer light. Adjust watering now.',
    ctaLabel: 'Read the guide',
    ctaHref: '/plant-care-guides/seasonal-plant-care-pakistan',
    image: '/images/guides/seasonal.webp',
    placement: 'homepage',
    active: true,
  },
];

interface CatalogState {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  guides: PlantCareGuide[];
  coupons: Coupon[];
  discounts: Discount[];
  banners: Banner[];
  settings: AdminSettings;
  createProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  adjustStock: (id: string, delta: number) => void;
  upsertCategory: (category: Category, originalSlug?: string) => void;
  deleteCategory: (slug: string) => void;
  upsertCollection: (collection: Collection, originalSlug?: string) => void;
  deleteCollection: (slug: string) => void;
  upsertGuide: (guide: PlantCareGuide, originalSlug?: string) => void;
  deleteGuide: (slug: string) => void;
  upsertCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;
  toggleCoupon: (id: string) => void;
  upsertDiscount: (discount: Discount) => void;
  deleteDiscount: (id: string) => void;
  upsertBanner: (banner: Banner) => void;
  deleteBanner: (id: string) => void;
  updateSettings: (patch: Partial<AdminSettings>) => void;
  resetCatalog: () => void;
}

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      products: seedProducts,
      categories: seedCategories,
      collections: seedCollections,
      guides: seedGuides,
      coupons: seedCoupons,
      discounts: seedDiscounts,
      banners: seedBanners,
      settings: defaultSettings,
      createProduct: (product) =>
        set((state) => ({ products: [{ ...product, id: uid('p') }, ...state.products] })),
      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({ products: state.products.filter((p) => p.id !== id) })),
      adjustStock: (id, delta) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p,
          ),
        })),
      upsertCategory: (category, originalSlug) =>
        set((state) => {
          const exists = state.categories.some((c) => c.slug === (originalSlug ?? category.slug));
          return {
            categories: exists
              ? state.categories.map((c) =>
                  c.slug === (originalSlug ?? category.slug) ? category : c,
                )
              : [...state.categories, category],
          };
        }),
      deleteCategory: (slug) =>
        set((state) => ({ categories: state.categories.filter((c) => c.slug !== slug) })),
      upsertCollection: (collection, originalSlug) =>
        set((state) => {
          const key = originalSlug ?? collection.slug;
          const exists = state.collections.some((c) => c.slug === key);
          return {
            collections: exists
              ? state.collections.map((c) => (c.slug === key ? collection : c))
              : [...state.collections, collection],
          };
        }),
      deleteCollection: (slug) =>
        set((state) => ({ collections: state.collections.filter((c) => c.slug !== slug) })),
      upsertGuide: (guide, originalSlug) =>
        set((state) => {
          const key = originalSlug ?? guide.slug;
          const exists = state.guides.some((g) => g.slug === key);
          return {
            guides: exists ? state.guides.map((g) => (g.slug === key ? guide : g)) : [guide, ...state.guides],
          };
        }),
      deleteGuide: (slug) =>
        set((state) => ({ guides: state.guides.filter((g) => g.slug !== slug) })),
      upsertCoupon: (coupon) =>
        set((state) => {
          const exists = state.coupons.some((c) => c.id === coupon.id);
          return {
            coupons: exists
              ? state.coupons.map((c) => (c.id === coupon.id ? coupon : c))
              : [coupon, ...state.coupons],
          };
        }),
      deleteCoupon: (id) =>
        set((state) => ({ coupons: state.coupons.filter((c) => c.id !== id) })),
      toggleCoupon: (id) =>
        set((state) => ({
          coupons: state.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
        })),
      upsertDiscount: (discount) =>
        set((state) => {
          const exists = state.discounts.some((d) => d.id === discount.id);
          return {
            discounts: exists
              ? state.discounts.map((d) => (d.id === discount.id ? discount : d))
              : [discount, ...state.discounts],
          };
        }),
      deleteDiscount: (id) =>
        set((state) => ({ discounts: state.discounts.filter((d) => d.id !== id) })),
      upsertBanner: (banner) =>
        set((state) => {
          const exists = state.banners.some((b) => b.id === banner.id);
          return {
            banners: exists
              ? state.banners.map((b) => (b.id === banner.id ? banner : b))
              : [banner, ...state.banners],
          };
        }),
      deleteBanner: (id) => set((state) => ({ banners: state.banners.filter((b) => b.id !== id) })),
      updateSettings: (patch) => set((state) => ({ settings: { ...state.settings, ...patch } })),
      resetCatalog: () =>
        set({
          products: seedProducts,
          categories: seedCategories,
          collections: seedCollections,
          guides: seedGuides,
          coupons: seedCoupons,
          discounts: seedDiscounts,
          banners: seedBanners,
          settings: defaultSettings,
        }),
    }),
    { name: 'verdant:catalog', version: 1 },
  ),
);
