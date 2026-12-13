import type { CategorySlug, Product } from '../../types';
import { indoorProducts } from './indoor';
import { outdoorProducts } from './outdoor';
import { floweringProducts } from './flowering';
import { succulentProducts } from './succulents';
import { supplyProducts } from './supplies';

export const seedProducts: Product[] = [
  ...indoorProducts,
  ...outdoorProducts,
  ...floweringProducts,
  ...succulentProducts,
  ...supplyProducts,
];

export const productBySlug = (slug: string, products: Product[] = seedProducts) =>
  products.find((p) => p.slug === slug);

export const productById = (id: string, products: Product[] = seedProducts) =>
  products.find((p) => p.id === id);

export const productsByCategory = (category: CategorySlug, products: Product[] = seedProducts) =>
  products.filter((p) => p.category === category);

export const productsByCollection = (slug: string, products: Product[] = seedProducts) =>
  products.filter((p) => p.collections.includes(slug));

export const featuredProducts = (products: Product[] = seedProducts) =>
  products.filter((p) => p.featured);

export const bestsellers = (products: Product[] = seedProducts) =>
  products.filter((p) => p.bestseller);

export const newArrivals = (products: Product[] = seedProducts) =>
  products.filter((p) => p.isNew);

export const relatedProducts = (product: Product, products: Product[] = seedProducts, limit = 4) =>
  products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collections.some((c) => product.collections.includes(c))))
    .slice(0, limit);

export { indoorProducts, outdoorProducts, floweringProducts, succulentProducts, supplyProducts };
