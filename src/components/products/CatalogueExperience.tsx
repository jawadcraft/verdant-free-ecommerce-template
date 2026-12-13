import { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Product } from '../../types';
import { applyFilters, useCatalogueFilters } from '../../hooks/useCatalogueFilters';
import { CatalogueFilters } from './CatalogueFilters';
import { ProductCard } from './ProductCard';
import { EmptyState, Pagination } from '../ui/Display';
import { Drawer } from '../ui/Modal';
import { Select } from '../ui/FormField';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { lightLabel, difficultyLabel, placementLabel } from '../../utils/format';

interface Props {
  scope: Product[];
  lockCategories?: boolean;
  lockCollections?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  perPage?: number;
}

const sortOptions: { value: string; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Top rated' },
  { value: 'name', label: 'Name A–Z' },
];

export const CatalogueExperience = ({
  scope,
  lockCategories,
  lockCollections,
  emptyTitle = 'No plants match these filters',
  emptyDescription = 'Try removing a filter or widening the price range.',
  perPage = 12,
}: Props) => {
  const { filters, page, toggleMulti, setSingle, setBool, setPrice, clearAll, setPage } = useCatalogueFilters();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const categories = useCatalogStore((s) => s.categories);
  const collections = useCatalogStore((s) => s.collections);

  const filtered = useMemo(() => applyFilters(scope, filters), [scope, filters]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const chips: { key: string; label: string; onRemove: () => void }[] = [];
  if (filters.query) chips.push({ key: 'q', label: `“${filters.query}”`, onRemove: () => setSingle('q', '') });
  filters.categories.forEach((c) =>
    chips.push({ key: `category-${c}`, label: categories.find((x) => x.slug === c)?.shortName ?? c, onRemove: () => toggleMulti('category', c) }),
  );
  filters.collections.forEach((c) =>
    chips.push({ key: `collection-${c}`, label: collections.find((x) => x.slug === c)?.name ?? c, onRemove: () => toggleMulti('collection', c) }),
  );
  filters.light.forEach((l) => chips.push({ key: `light-${l}`, label: lightLabel[l], onRemove: () => toggleMulti('light', l) }));
  filters.difficulty.forEach((d) => chips.push({ key: `difficulty-${d}`, label: difficultyLabel[d], onRemove: () => toggleMulti('difficulty', d) }));
  filters.placement.forEach((p) => chips.push({ key: `placement-${p}`, label: placementLabel[p], onRemove: () => toggleMulti('placement', p) }));
  if (filters.priceMin > 0 || filters.priceMax < 30000)
    chips.push({ key: 'price', label: `Rs. ${filters.priceMin} – ${filters.priceMax}`, onRemove: () => setPrice(0, 30000) });
  if (filters.inStockOnly) chips.push({ key: 'stock', label: 'In stock', onRemove: () => setBool('stock', false) });
  if (filters.petSafeOnly) chips.push({ key: 'pet', label: 'Pet-safe', onRemove: () => setBool('pet', false) });

  const filterProps = {
    filters,
    scope,
    onToggle: toggleMulti,
    onSingle: setSingle,
    onBool: setBool,
    onPrice: setPrice,
    onClear: clearAll,
    lockCategories,
    lockCollections,
    categories,
    collections,
  };

  return (
    <div className="shop-layout">
      <aside className="filters-desktop" aria-label="Filters">
        <CatalogueFilters {...filterProps} />
      </aside>

      <div>
        <div className="shop-toolbar">
          <span className="shop-toolbar__count" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </span>
          <div className="shop-toolbar__right">
            <button className="btn btn--outline btn--sm filter-toggle" onClick={() => setDrawerOpen(true)}>
              <SlidersHorizontal size={14} /> Filters {chips.length > 0 && `(${chips.length})`}
            </button>
            <label htmlFor="sort" className="visually-hidden">Sort products</label>
            <Select id="sort" value={filters.sort} onChange={(e) => setSingle('sort', e.target.value)}>
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          </div>
        </div>

        {chips.length > 0 && (
          <div className="active-filters">
            {chips.map((chip) => (
              <button key={chip.key} className="chip chip--active chip--removable" onClick={chip.onRemove}>
                {chip.label} <X size={12} />
              </button>
            ))}
            <button className="chip" onClick={clearAll}>Clear all</button>
          </div>
        )}

        {visible.length > 0 ? (
          <>
            <div className="product-grid">
              {visible.map((product, i) => <ProductCard key={product.id} product={product} index={i} />)}
            </div>
            <div style={{ marginTop: 'var(--space-10)' }}>
              <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
            </div>
          </>
        ) : (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            action={<button className="btn btn--outline btn--sm" onClick={clearAll}>Clear filters</button>}
          />
        )}
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Filters" side="left">
        <div className="filter-drawer">
          <CatalogueFilters {...filterProps} />
          <button className="btn btn--primary btn--block" onClick={() => setDrawerOpen(false)} style={{ marginTop: 'var(--space-4)' }}>
            Show {filtered.length} results
          </button>
        </div>
      </Drawer>
    </div>
  );
};
