/* ------------------------------------------------------------------
   VERDANT domain models
   Shared by the storefront, the customer dashboard and the admin app.
------------------------------------------------------------------- */

export type ThemeMode = 'light' | 'dark' | 'system';

export type CategorySlug =
  | 'indoor-plants'
  | 'outdoor-plants'
  | 'flowering-plants'
  | 'succulents-cacti'
  | 'pots-planters'
  | 'gardening-supplies'
  | 'plant-care';

export type LightNeed = 'low' | 'medium' | 'bright-indirect' | 'full-sun';
export type WaterNeed = 'low' | 'moderate' | 'frequent';
export type HumidityNeed = 'low' | 'moderate' | 'high';
export type Difficulty = 'easy' | 'moderate' | 'expert';
export type Placement = 'indoor' | 'outdoor' | 'both';
export type ProductStatus = 'active' | 'draft' | 'archived';

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
}

export interface PlantAttributes {
  botanicalName?: string;
  commonName?: string;
  plantType?: string;
  light: LightNeed;
  water: WaterNeed;
  humidity?: HumidityNeed;
  soil?: string;
  matureSize?: string;
  potSize?: string;
  /** true = listed pet-safe, false = listed toxic, null = not verified */
  petSafe?: boolean | null;
  difficulty: Difficulty;
  placement: Placement;
  flowering?: boolean;
  growthHabit?: string;
  temperature?: string;
  wateringGuidance?: string;
  sunlightGuidance?: string;
  seasonal?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  details: string[];
  category: CategorySlug;
  productType: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  stock: number;
  rating: number;
  reviewCount: number;
  images: ProductImage[];
  attributes?: PlantAttributes;
  specifications: { label: string; value: string }[];
  tags: string[];
  collections: string[];
  featured?: boolean;
  isNew?: boolean;
  bestseller?: boolean;
  status: ProductStatus;
  seoTitle: string;
  seoDescription: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
}

export interface GuideSection {
  heading: string;
  body: string[];
  steps?: string[];
  tip?: string;
}

export interface PlantCareGuide {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  topic: 'Beginner' | 'Watering' | 'Light' | 'Soil' | 'Seasonal' | 'Pests' | 'Species' | 'Space';
  readMinutes: number;
  image: string;
  intro: string;
  sections: GuideSection[];
  relatedSpecies: string[];
  relatedProductSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  status: 'published' | 'draft';
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

export interface CompareItem {
  productId: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  area: string;
  street: string;
  building?: string;
  postalCode?: string;
  instructions?: string;
  isDefault?: boolean;
}

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  joinedAt: string;
  ordersCount: number;
  totalSpent: number;
  tier: 'Seedling' | 'Grove' | 'Evergreen';
}

export type OrderStatus =
  | 'placed'
  | 'processing'
  | 'packed'
  | 'dispatched'
  | 'delivered'
  | 'cancelled'
  | 'return-requested';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderTimelineEntry {
  label: string;
  at: string;
  done: boolean;
}

export interface Order {
  id: string;
  reference: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  customerId: string;
  customerName: string;
  email: string;
  phone: string;
  address: Omit<Address, 'id'>;
  shippingMethodId: string;
  shippingMethodLabel: string;
  paymentMethodId: string;
  paymentMethodLabel: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  couponCode?: string;
  notes?: string;
  timeline: OrderTimelineEntry[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: 'percent' | 'fixed';
  value: number;
  minSubtotal: number;
  active: boolean;
  expiresAt?: string;
}

export interface Discount {
  id: string;
  name: string;
  scope: string;
  type: 'percent' | 'fixed';
  value: number;
  active: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  placement: 'announcement' | 'homepage' | 'category';
  active: boolean;
}

export interface ShippingMethod {
  id: string;
  label: string;
  description: string;
  price: number;
  eta: string;
  enabled: boolean;
}

export interface PaymentMethod {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  demo: boolean;
}

export interface AdminSettings {
  brandName: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  whatsapp: string;
  address: string;
  freeShippingThreshold: number;
  codEnabled: boolean;
  livePlantDelivery: string;
  timezone: string;
  currency: string;
  instagram: string;
  facebook: string;
  pinterest: string;
  announcement: string;
}

export interface ProductFilters {
  query: string;
  categories: CategorySlug[];
  collections: string[];
  light: LightNeed[];
  difficulty: Difficulty[];
  placement: Placement[];
  priceMin: number;
  priceMax: number;
  inStockOnly: boolean;
  petSafeOnly: boolean;
  sort: SortKey;
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'name';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'info' | 'error';
}
