import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Category, Collection, Product, ProductFilters } from '../../types';
import { categories as allCategories } from '../../data/categories';
import { collections as allCollections } from '../../data/collections';
import { lightLabel, waterLabel, difficultyLabel, placementLabel } from '../../utils/format';

interface Props {
  filters: ProductFilters;
  scope: Product[];
  onToggle: (key: string, value: string) => void;
  onSingle: (key: string, value: string) => void;
  onBool: (key: string, value: boolean) => void;
  onPrice: (min: number, max: number) => void;
  onClear: () => void;
  lockCategories?: boolean;
  lockCollections?: boolean;
  categories?: Category[];
  collections?: Collection[];
}

const FilterGroup = ({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="filter-group">
      <button className="filter-group__head" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {title}
        <ChevronDown size={15} />
      </button>
      {open && <div className="filter-group__body">{children}</div>}
    </div>
  );
};

const CheckRow = ({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) => (
  <label className="filter-check">
    <span>
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </span>
    {count !== undefined && <span className="filter-check__count">{count}</span>}
  </label>
);

export const CatalogueFilters = ({
  filters,
  scope,
  onToggle,
  onSingle,
  onBool,
  onPrice,
  onClear,
  lockCategories,
  lockCollections,
  categories = allCategories,
  collections = allCollections,
}: Props) => {
  const [min, setMin] = useState(String(filters.priceMin));
  const [max, setMax] = useState(String(filters.priceMax));
  const activeCount =
    filters.categories.length + filters.collections.length + filters.light.length + filters.difficulty.length +
    filters.placement.length + (filters.inStockOnly ? 1 : 0) + (filters.petSafeOnly ? 1 : 0) +
    (filters.priceMin > 0 || filters.priceMax < 30000 ? 1 : 0);

  const countBy = (predicate: (p: Product) => boolean) => scope.filter(predicate).length;

  return (
    <div className="filters" role="group" aria-label="Product filters">
      <div className="row between" style={{ paddingBlock: 'var(--space-3)' }}>
        <span className="label">Filter</span>
        <button className="tiny muted" onClick={onClear} style={{ textDecoration: 'underline' }}>
          Clear {activeCount > 0 ? `(${activeCount})` : ''}
        </button>
      </div>

      {!lockCategories && (
        <FilterGroup title="Category" defaultOpen>
          {categories.map((c) => (
            <CheckRow
              key={c.slug}
              label={c.shortName}
              count={countBy((p) => p.category === c.slug)}
              checked={filters.categories.includes(c.slug)}
              onChange={() => onToggle('category', c.slug)}
            />
          ))}
        </FilterGroup>
      )}

      {!lockCollections && (
        <FilterGroup title="Collection">
          <select className="select" value={filters.collections[0] ?? ''} onChange={(e) => onSingle('collection', e.target.value)} aria-label="Filter by collection">
            <option value="">All collections</option>
            {collections.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </FilterGroup>
      )}

      <FilterGroup title="Light">
        {(Object.keys(lightLabel) as (keyof typeof lightLabel)[]).map((key) => (
          <CheckRow
            key={key}
            label={lightLabel[key]}
            count={countBy((p) => p.attributes?.light === key)}
            checked={filters.light.includes(key as never)}
            onChange={() => onToggle('light', key)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Care level">
        {(Object.keys(difficultyLabel) as (keyof typeof difficultyLabel)[]).map((key) => (
          <CheckRow
            key={key}
            label={difficultyLabel[key]}
            count={countBy((p) => p.attributes?.difficulty === key)}
            checked={filters.difficulty.includes(key as never)}
            onChange={() => onToggle('difficulty', key)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Placement">
        {(Object.keys(placementLabel) as (keyof typeof placementLabel)[]).map((key) => (
          <CheckRow
            key={key}
            label={placementLabel[key]}
            count={countBy((p) => p.attributes?.placement === key)}
            checked={filters.placement.includes(key as never)}
            onChange={() => onToggle('placement', key)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price (PKR)" defaultOpen>
        <div className="price-inputs">
          <label htmlFor="price-min" className="visually-hidden">Minimum price</label>
          <input id="price-min" className="input" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value)} onBlur={() => onPrice(Number(min) || 0, Number(max) || 30000)} onKeyDown={(e) => e.key === 'Enter' && onPrice(Number(min) || 0, Number(max) || 30000)} />
          <span className="muted tiny">to</span>
          <label htmlFor="price-max" className="visually-hidden">Maximum price</label>
          <input id="price-max" className="input" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value)} onBlur={() => onPrice(Number(min) || 0, Number(max) || 30000)} onKeyDown={(e) => e.key === 'Enter' && onPrice(Number(min) || 0, Number(max) || 30000)} />
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <CheckRow label="In stock only" checked={filters.inStockOnly} onChange={() => onBool('stock', !filters.inStockOnly)} />
        <CheckRow label="Verified pet-safe" checked={filters.petSafeOnly} onChange={() => onBool('pet', !filters.petSafeOnly)} />
      </FilterGroup>

      <div style={{ paddingBlock: 'var(--space-4)' }} className="tiny muted">
        Water needs are listed on each product: {Object.values(waterLabel).join(' · ')}.
      </div>
    </div>
  );
};
