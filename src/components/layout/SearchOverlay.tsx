import { asset } from '../../utils/asset';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, Leaf, Search as SearchIcon, X } from 'lucide-react';
import { useUiStore } from '../../stores/useUiStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useDebounce, useEscape, useLockBodyScroll } from '../../hooks/useUi';
import { formatPrice } from '../../utils/format';

const TRENDING = ['Monstera', 'Low light', 'Terracotta', 'Pet-friendly', 'Succulent', 'Pruning'];
const RECENT_KEY = 'verdant:recent-searches';

const readRecent = (): string[] => {
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as string[]).slice(0, 4) : [];
  } catch {
    return [];
  }
};

export const SearchOverlay = () => {
  const { searchOpen, setSearchOpen } = useUiStore();
  const products = useCatalogStore((s) => s.products);
  const categories = useCatalogStore((s) => s.categories);
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>(readRecent);
  const debounced = useDebounce(query, 180);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEscape(() => setSearchOpen(false), searchOpen);
  useLockBodyScroll(searchOpen);

  useEffect(() => {
    if (!searchOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) =>
        [p.name, p.subtitle, p.attributes?.botanicalName, p.attributes?.commonName, p.category, ...p.tags]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [debounced, products]);

  const popular = useMemo(
    () => products.filter((p) => p.featured).slice(0, 3),
    [products],
  );

  if (!searchOpen) return null;

  const close = () => setSearchOpen(false);

  const remember = (term: string) => {
    const next = [term, ...recent.filter((r) => r.toLowerCase() !== term.toLowerCase())].slice(0, 4);
    setRecent(next);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  };

  const submit = (value: string) => {
    const term = value.trim();
    if (!term) return;
    remember(term);
    close();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit(query);
    }
    if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault();
      resultsRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    }
  };

  return createPortal(
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search the nursery">
      <div className="search-overlay__scrim" onClick={close} aria-hidden="true" />
      <div className="search-shell">
        <div className="search-shell__bar">
          <SearchIcon size={22} strokeWidth={1.4} aria-hidden="true" />
          <label htmlFor="global-search" className="visually-hidden">Search plants, pots and guides</label>
          <input
            id="global-search"
            ref={inputRef}
            placeholder="Search plants, pots, care…"
            value={query}
            autoComplete="off"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
          />
          {query && (
            <button className="search-shell__clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
          <kbd className="search-kbd">Esc</kbd>
          <button className="icon-btn search-shell__close" onClick={close} aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        <div className="search-shell__body">
          <aside className="search-shell__aside">
            <span className="search-shell__label">Browse</span>
            <div className="search-shell__cats">
              {categories.slice(0, 5).map((c) => (
                <Link key={c.slug} to={`/category/${c.slug}`} onClick={close} className="search-cat">
                  <span>{c.name}</span>
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>

            {recent.length > 0 && (
              <>
                <span className="search-shell__label" style={{ marginTop: 'var(--space-5)' }}>
                  Recent
                  <button className="search-shell__reset" onClick={() => { setRecent([]); window.localStorage.removeItem(RECENT_KEY); }}>Clear</button>
                </span>
                <div className="search-shell__chips">
                  {recent.map((r) => (
                    <button key={r} className="chip" onClick={() => setQuery(r)}>
                      <Clock size={12} /> {r}
                    </button>
                  ))}
                </div>
              </>
            )}

            <span className="search-shell__label" style={{ marginTop: 'var(--space-5)' }}>Trending</span>
            <div className="search-shell__chips">
              {TRENDING.map((t) => (
                <button key={t} className="chip" onClick={() => setQuery(t)}>{t}</button>
              ))}
            </div>
          </aside>

          <div className="search-shell__results" ref={resultsRef}>
            {query ? (
              <>
                <div className="search-shell__results-head">
                  <span className="label">{results.length} {results.length === 1 ? 'match' : 'matches'}</span>
                  <span className="tiny muted">for “{query}”</span>
                </div>
                {results.length === 0 ? (
                  <div className="search-empty">
                    <Leaf size={24} strokeWidth={1.2} />
                    <p>Nothing matched “{query}”.</p>
                    <span className="tiny muted">Try a plant family, a need like “shade”, or a product type.</span>
                  </div>
                ) : (
                  <div className="search-results">
                    {results.map((p) => (
                      <Link key={p.id} to={`/product/${p.slug}`} className="search-result" onClick={close}>
                        <img src={asset(p.images[0]?.src)} alt="" loading="lazy" />
                        <span className="search-result__text">
                          <span className="search-result__name">{p.name}</span>
                          <span className="search-result__meta">
                            {p.attributes?.botanicalName ?? p.productType} · {formatPrice(p.price)}
                          </span>
                        </span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    ))}
                    <button className="search-all" onClick={() => submit(query)}>
                      See all results for “{query}” <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="search-shell__results-head">
                  <span className="label">Popular right now</span>
                  <span className="tiny muted">Hand-picked from the nursery</span>
                </div>
                <div className="search-popular">
                  {popular.map((p) => (
                    <Link key={p.id} to={`/product/${p.slug}`} className="search-popular__card" onClick={close}>
                      <img src={asset(p.images[0]?.src)} alt={p.images[0]?.alt ?? p.name} loading="lazy" />
                      <span className="search-popular__name">{p.name}</span>
                      <span className="tiny muted">{formatPrice(p.price)}</span>
                    </Link>
                  ))}
                </div>
                <p className="search-shell__hint">
                  <Leaf size={13} /> Try “low light” or “terracotta” to narrow the nursery.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="search-shell__foot">
          <span><kbd>↵</kbd> search all</span>
          <span><kbd>↓</kbd> results</span>
          <span><kbd>esc</kbd> close</span>
          <span className="search-shell__foot-brand">Verdant · Living Collection</span>
        </div>
      </div>
    </div>,
    document.body,
  );
};
