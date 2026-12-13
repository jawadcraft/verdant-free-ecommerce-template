import { asset } from '../../utils/asset';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { navLinks } from '../../config/site';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useCartStore, cartCount } from '../../stores/useCartStore';
import { useWishlistStore } from '../../stores/useListStore';
import { useUiStore } from '../../stores/useUiStore';
import { ThemeToggle } from './ThemeToggle';

type MegaKey = 'shop' | 'collections' | 'guides';

const Wordmark = () => (
  <Link to="/" className="wordmark">
    <span className="wordmark__row">
      <svg className="wordmark__mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21c0-7 3-12 9-14-.7 7-4 12-9 14Z" />
        <path d="M12 21C7 14 4 11 2 10c1.5 6 4.6 9.8 10 11Z" />
        <path d="M12 20v-6" />
      </svg>
      <span className="wordmark__text">Verdant</span>
    </span>
    <span className="wordmark__sub">The Living Collection</span>
  </Link>
);

const NavLabel = ({ label }: { label: string }) => (
  <span className="nav-link__roll">
    <span>{label}</span>
    <span aria-hidden="true">{label}</span>
  </span>
);

export const Header = () => {
  const announcement = useCatalogStore((s) => s.settings.announcement);
  const categories = useCatalogStore((s) => s.categories);
  const collections = useCatalogStore((s) => s.collections);
  const guides = useCatalogStore((s) => s.guides);
  const products = useCatalogStore((s) => s.products);
  const cartItems = useCartStore((s) => s.lines);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const { setCartOpen, setSearchOpen, setMenuOpen } = useUiStore();
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenMega(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setOpenMega(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const categoryCount = (slug: string) => products.filter((p) => p.category === slug).length;
  const collectionCount = (slug: string) => products.filter((p) => p.collections.includes(slug)).length;
  const publishedGuides = guides.filter((g) => g.status === 'published');

  const megaFor = (key: MegaKey) => {
    if (key === 'shop') {
      return (
        <div className="mega" id="mega-shop">
          <div className="container mega__inner">
            <div className="mega__col">
              <span className="mega__label">Departments</span>
              <div className="mega__list">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/category/${c.slug}`}>
                    <span>{c.name}</span>
                    <span className="mega__count">{String(categoryCount(c.slug)).padStart(2, '0')}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="mega__col">
              <span className="mega__label">Shop by need</span>
              <div className="mega__chips">
                {['low-maintenance', 'pet-friendly', 'shade-loving', 'sun-loving', 'statement-plants', 'desk-office'].map((slug) => {
                  const collection = collections.find((c) => c.slug === slug);
                  return collection ? (
                    <Link key={slug} to={`/collections/${slug}`} className="mega__chip">{collection.name}</Link>
                  ) : null;
                })}
              </div>
              <span className="mega__label" style={{ marginTop: 'var(--space-5)' }}>Tools & care</span>
              <div className="mega__list mega__list--plain">
                <Link to="/category/pots-planters">Pots & planters<span className="mega__count">06</span></Link>
                <Link to="/category/gardening-supplies">Gardening supplies<span className="mega__count">05</span></Link>
                <Link to="/category/plant-care">Plant care products<span className="mega__count">04</span></Link>
              </div>
            </div>
            <Link to="/collections/best-indoor-plants" className="mega__feature">
              <img src={asset('/images/collections/best-indoor-plants.webp')} alt="" loading="lazy" />
              <span className="mega__feature-body">
                <span className="mega__feature-kicker">Start here</span>
                <span className="mega__feature-title">The indoor collection</span>
                <span className="mega__feature-cta">Browse the edit <ArrowUpRight size={14} /></span>
              </span>
            </Link>
          </div>
          <div className="container mega__foot">
            <Link to="/shop" className="mega__foot-link">Shop all 50 pieces <ArrowRight size={14} /></Link>
            <div className="row gap-5">
              <Link to="/shop?sort=newest" className="mega__foot-link">New arrivals</Link>
              <Link to="/plant-finder" className="mega__foot-link">Plant finder</Link>
            </div>
          </div>
        </div>
      );
    }

    if (key === 'collections') {
      return (
        <div className="mega" id="mega-collections">
          <div className="container mega__inner mega__inner--collections">
            <Link to="/collections/tropical" className="mega__feature mega__feature--tall">
              <img src={asset('/images/collections/tropical.webp')} alt="" loading="lazy" />
              <span className="mega__feature-body">
                <span className="mega__feature-kicker">Editorial collection</span>
                <span className="mega__feature-title">Tropical, in full leaf</span>
                <span className="mega__feature-cta">Explore tropical <ArrowUpRight size={14} /></span>
              </span>
            </Link>
            <div className="mega__col mega__col--wide">
              <span className="mega__label">All collections · {collections.length}</span>
              <div className="mega__collection-grid">
                {collections.map((c) => (
                  <Link key={c.id} to={`/collections/${c.slug}`} className="mega__collection-link">
                    <span>{c.name}</span>
                    <span className="mega__count">{collectionCount(c.slug)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="container mega__foot">
            <Link to="/collections" className="mega__foot-link">View every collection <ArrowRight size={14} /></Link>
            <span className="tiny muted">Curated, not crowded.</span>
          </div>
        </div>
      );
    }

    return (
      <div className="mega" id="mega-guides">
        <div className="container mega__inner">
          <div className="mega__col">
            <span className="mega__label">Topics</span>
            <div className="mega__list mega__list--plain">
              {['Beginner', 'Watering', 'Light', 'Soil', 'Seasonal', 'Pests', 'Species', 'Space'].map((topic) => (
                <Link key={topic} to="/plant-care-guides">{topic}</Link>
              ))}
            </div>
          </div>
          <div className="mega__col">
            <span className="mega__label">Latest notes</span>
            <div className="mega__guide-list">
              {publishedGuides.slice(0, 3).map((g) => (
                <Link key={g.id} to={`/plant-care-guides/${g.slug}`} className="mega__guide">
                  <img src={asset(g.image)} alt="" loading="lazy" />
                  <span>
                    <span className="mega__guide-title">{g.title}</span>
                    <span className="mega__guide-meta">{g.topic} · {g.readMinutes} min</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <Link to="/plant-care-guides" className="mega__feature">
            <img src={asset('/images/guides/watering.webp')} alt="" loading="lazy" />
            <span className="mega__feature-body">
              <span className="mega__feature-kicker">{publishedGuides.length} care guides</span>
              <span className="mega__feature-title">Read the journal</span>
              <span className="mega__feature-cta">All guides <ArrowUpRight size={14} /></span>
            </span>
          </Link>
        </div>
        <div className="container mega__foot">
          <Link to="/plant-finder" className="mega__foot-link">Not sure what fits? Try the plant finder <ArrowRight size={14} /></Link>
          <span className="tiny muted">General guidance, not professional diagnosis.</span>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="announcement">
        <div className="container announcement__inner">
          <span>{announcement}</span>
          <Link to="/shipping">Delivery details</Link>
        </div>
      </div>
      <header className="site-header" onMouseLeave={() => setOpenMega(null)}>
        <div className="container header-inner">
          <Wordmark />

          <nav className="primary-nav" aria-label="Primary">
            {navLinks.map((item) =>
              item.mega ? (
                <div
                  className="nav-item"
                  key={item.href}
                  onMouseEnter={() => setOpenMega(item.mega as MegaKey)}
                  onFocus={() => setOpenMega(item.mega as MegaKey)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMega(null);
                  }}
                >
                  <button
                    className={`nav-link${openMega === item.mega ? ' is-open' : ''}`}
                    aria-expanded={openMega === item.mega}
                    aria-controls={`mega-${item.mega}`}
                    onClick={() => setOpenMega(openMega === item.mega ? null : (item.mega as MegaKey))}
                  >
                    <NavLabel label={item.label} />
                    <ChevronDown size={12} className="nav-link__chev" aria-hidden="true" />
                  </button>
                  {openMega === item.mega && megaFor(item.mega as MegaKey)}
                </div>
              ) : (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                >
                  <NavLabel label={item.label} />
                </NavLink>
              ),
            )}
          </nav>

          <div className="header-actions">
            <button
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <Search size={16} strokeWidth={1.7} />
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <div className="header-actions__desktop row">
              <ThemeToggle compact />
              <Link to="/account" className="icon-btn" aria-label="Your account">
                <User size={19} strokeWidth={1.6} />
              </Link>
              <Link to="/wishlist" className="icon-btn header-action" aria-label={`Wishlist, ${wishlistCount} saved`}>
                <Heart size={19} strokeWidth={1.6} />
                {wishlistCount > 0 && <span className="header-count">{wishlistCount}</span>}
              </Link>
            </div>
            <button className="icon-btn header-action" onClick={() => setCartOpen(true)} aria-label={`Cart, ${cartCount(cartItems)} items`}>
              <ShoppingBag size={19} strokeWidth={1.6} />
              {cartCount(cartItems) > 0 && <span className="header-count">{cartCount(cartItems)}</span>}
            </button>
            <button className="icon-btn menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
