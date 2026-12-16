import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { brand } from '../../config/brand';
import { useCatalogStore } from '../../stores/useCatalogStore';

export const Footer = () => {
  const settings = useCatalogStore((s) => s.settings);
  const categories = useCatalogStore((s) => s.categories);

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link to="/" className="footer-wordmark">VERDANT</Link>
          <p>
            A living collection of plants, pots and quiet essentials. Grown and chosen in Pakistan, packed
            with care for the trip home.
          </p>
          <div className="footer-links" style={{ flexDirection: 'row', gap: 'var(--space-5)' }}>
            <a href={settings.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={settings.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={settings.pinterest} target="_blank" rel="noreferrer">Pinterest</a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Shop</h3>
          <div className="footer-links">
            <Link to="/shop">All plants</Link>
            {categories.map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`}>{c.name}</Link>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h3>Discover</h3>
          <div className="footer-links">
            <Link to="/collections">Collections</Link>
            <Link to="/plant-finder">Plant finder</Link>
            <Link to="/plant-care-guides">Care guides</Link>
            <Link to="/about">Our story</Link>
            <Link to="/compare">Compare plants</Link>
          </div>
        </div>

        <div className="footer-col">
          <h3>Help</h3>
          <div className="footer-links">
            <Link to="/contact">Contact us</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/shipping">Shipping & delivery</Link>
            <Link to="/returns">Returns policy</Link>
            <Link to="/account/track-order">Track an order</Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-contact" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 'var(--space-6)', paddingBottom: 'var(--space-6)' }}>
          <span className="row gap-2"><Mail size={14} /> {settings.supportEmail}</span>
          <span className="row gap-2"><Phone size={14} /> {settings.supportPhone}</span>
          <span className="row gap-2"><MapPin size={14} /> {settings.address}</span>
          <span className="row gap-2"><Clock size={14} /> {brand.hours[0].day}, {brand.hours[0].value} PKT</span>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VERDANT · The Living Collection</span>
          <div className="footer-bottom__links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/returns">Returns</Link>
            <span>Prices in PKR</span>
            <a href="https://www.jawadiftikhar.com" target="_blank" rel="noreferrer">Site by Jawad Iftikhar</a>
                <a href="https://docs.jawadiftikhar.com/docs/verdant.html">Documentation</a>
          </div>
          <span className="footer-place">Islamabad, Pakistan · Asia/Karachi</span>
        </div>
      </div>
    </footer>
  );
};
