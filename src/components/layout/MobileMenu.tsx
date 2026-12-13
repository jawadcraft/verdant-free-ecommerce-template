import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Search, ShoppingBag, User } from 'lucide-react';
import { Drawer } from '../ui/Modal';
import { useUiStore } from '../../stores/useUiStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { navLinks } from '../../config/site';
import { ThemeToggle } from './ThemeToggle';
import { brand } from '../../config/brand';

export const MobileMenu = () => {
  const { menuOpen, setMenuOpen, setSearchOpen, setCartOpen } = useUiStore();
  const categories = useCatalogStore((s) => s.categories);
  const close = () => setMenuOpen(false);

  return (
    <Drawer open={menuOpen} onClose={close} title="Menu" side="left">
      <div className="mobile-menu">
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} className="mobile-menu__link" onClick={close}>
              {link.label}
              <ArrowUpRight size={18} className="mobile-menu__arrow" />
            </Link>
          ))}
        </nav>

        <div className="mobile-menu__departments">
          <span className="label">Departments</span>
          <div className="row gap-2 wrap">
            {categories.map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`} className="chip" onClick={close}>{c.name}</Link>
            ))}
          </div>
        </div>

        <div className="row gap-2 wrap" style={{ marginTop: 'var(--space-5)' }}>
          <button className="chip" onClick={() => { close(); setSearchOpen(true); }}><Search size={14} /> Search</button>
          <button className="chip" onClick={() => { close(); setCartOpen(true); }}><ShoppingBag size={14} /> Cart</button>
          <Link to="/account" className="chip" onClick={close}><User size={14} /> Account</Link>
          <Link to="/wishlist" className="chip" onClick={close}><Heart size={14} /> Wishlist</Link>
          <span className="chip" style={{ paddingInline: 0 }}><ThemeToggle compact /></span>
        </div>

        <div className="mobile-menu__foot">
          <span>{brand.address}</span>
          <a href={`mailto:${brand.email}`} className="row gap-2">{brand.email} <ArrowUpRight size={13} /></a>
          <span className="tiny">Demo storefront · Prices in PKR</span>
        </div>
      </div>
    </Drawer>
  );
};
