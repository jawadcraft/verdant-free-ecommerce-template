import { useSearchParams } from 'react-router-dom';
import type { CategorySlug, Difficulty, LightNeed, Placement, Product, ProductFilters, SortKey } from '../types';
import { categoryBySlug } from '../data/categories';

const defaults = {
  query: '',
  priceMin: 0,
  priceMax: 30000,
};

export const parseFilters = (params: URLSearchParams): ProductFilters => ({
  query: params.get('q') ?? defaults.query,
  categories: params.getAll('category') as CategorySlug[],
  collections: params.getAll('collection'),
  light: params.getAll('light') as LightNeed[],
  difficulty: params.getAll('difficulty') as Difficulty[],
  placement: params.getAll('placement') as Placement[],
  priceMin: Number(params.get('min') ?? defaults.priceMin),
  priceMax: Number(params.get('max') ?? defaults.priceMax),
  inStockOnly: params.get('stock') === '1',
  petSafeOnly: params.get('pet') === '1',
  sort: (params.get('sort') as SortKey) || 'featured',
});

export const applyFilters = (products: Product[], filters: ProductFilters): Product[] => {
  const q = filters.query.trim().toLowerCase();
  const result = products.filter((p) => {
    if (q) {
      const haystack = [
        p.name,
        p.subtitle,
        p.description,
        p.attributes?.botanicalName,
        p.attributes?.commonName,
        p.productType,
        categoryBySlug(p.category)?.name,
        ...p.tags,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.categories.length && !filters.categories.includes(p.category)) return false;
    if (filters.collections.length && !p.collections.some((c) => filters.collections.includes(c))) return false;
    if (filters.light.length && (!p.attributes || !filters.light.includes(p.attributes.light))) return false;
    if (filters.difficulty.length && (!p.attributes || !filters.difficulty.includes(p.attributes.difficulty))) return false;
    if (filters.placement.length && (!p.attributes || !filters.placement.includes(p.attributes.placement))) return false;
    if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
    if (filters.inStockOnly && p.stock <= 0) return false;
    if (filters.petSafeOnly && p.attributes?.petSafe !== true) return false;
    return true;
  });

  switch (filters.sort) {
    case 'price-asc':
      return [...result].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...result].sort((a, b) => b.price - a.price);
    case 'newest':
      return [...result].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.id.localeCompare(a.id));
    case 'rating':
      return [...result].sort((a, b) => b.rating - a.rating);
    case 'name':
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return [...result].sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)) ||
          b.rating - a.rating,
      );
  }
};

export const useCatalogueFilters = () => {
  const [params, setParams] = useSearchParams();
  const filters = parseFilters(params);
  const page = Math.max(1, Number(params.get('page') ?? 1));

  const update = (mutator: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(params);
    mutator(next);
    next.delete('page');
    setParams(next, { replace: true });
  };

  const toggleMulti = (key: string, value: string) =>
    update((next) => {
      const values = next.getAll(key);
      next.delete(key);
      (values.includes(value) ? values.filter((v) => v !== value) : [...values, value]).forEach((v) =>
        next.append(key, v),
      );
    });

  const setSingle = (key: string, value: string) =>
    update((next) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    });

  const setBool = (key: string, value: boolean) =>
    update((next) => {
      if (value) next.set(key, '1');
      else next.delete(key);
    });

  const setPrice = (min: number, max: number) =>
    update((next) => {
      next.set('min', String(Math.max(0, min)));
      next.set('max', String(Math.max(min, max)));
    });

  const clearAll = () => setParams(new URLSearchParams());

  const setPage = (nextPage: number) => {
    const next = new URLSearchParams(params);
    next.set('page', String(nextPage));
    setParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { params, filters, page, update, toggleMulti, setSingle, setBool, setPrice, clearAll, setPage };
};
