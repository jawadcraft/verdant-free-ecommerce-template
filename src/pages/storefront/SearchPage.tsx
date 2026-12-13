import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { CatalogueExperience } from '../../components/products/CatalogueExperience';
import { Breadcrumbs } from '../../components/ui/Display';
import { useDebounce } from '../../hooks/useUi';

const popular = ['Monstera', 'low light', 'terracotta', 'succulent', 'pet-safe', 'rose', 'pruner'];

const SearchPage = () => {
  const [params, setParams] = useSearchParams();
  const products = useCatalogStore((s) => s.products);
  const q = params.get('q') ?? '';
  const [value, setValue] = useState(q);
  const debounced = useDebounce(value, 400);

  useSeo({
    title: q ? `Search: ${q} | VERDANT` : 'Search | VERDANT',
    description: 'Search plants, pots, tools and care guides across the VERDANT nursery.',
    canonicalPath: '/search',
  });

  useEffect(() => {
    setValue(q);
  }, [q]);

  useEffect(() => {
    if (debounced === q) return;
    const next = new URLSearchParams(params);
    if (debounced.trim()) next.set('q', debounced.trim());
    else next.delete('q');
    next.delete('page');
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <>
      <section className="page-hero container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />
        <div style={{ marginTop: 'var(--space-6)', maxWidth: 820 }}>
          <span className="index-mark">Find something growing</span>
          <h1 className="page-hero__title" style={{ marginTop: 'var(--space-3)' }}>
            {q ? <>Results for <span style={{ color: 'var(--botanical)' }}>“{q}”</span></> : 'What are you looking for?'}
          </h1>
          <form
            role="search"
            className="search-field"
            style={{ marginTop: 'var(--space-6)' }}
            onSubmit={(e) => e.preventDefault()}
          >
            <SearchIcon size={22} strokeWidth={1.4} aria-hidden="true" />
            <label htmlFor="search-page-input" className="visually-hidden">Search the nursery</label>
            <input
              id="search-page-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Try “snake plant”, “terracotta”, “low light”…"
            />
          </form>
          <div className="row gap-2 wrap" style={{ marginTop: 'var(--space-4)' }}>
            {popular.map((term) => (
              <button key={term} className="chip" onClick={() => setValue(term)}>{term}</button>
            ))}
          </div>
        </div>
      </section>
      <div className="container">
        <CatalogueExperience
          scope={products}
          perPage={12}
          emptyTitle="Nothing matched that search"
          emptyDescription="Try a broader word, a plant family, or a need like “shade” or “flowering”."
        />
      </div>
    </>
  );
};

export default SearchPage;
