import { asset } from '../../utils/asset';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Leaf } from 'lucide-react';
import { SectionHeading } from '../ui/Display';
import { ProductCard } from '../products/ProductCard';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { categories } from '../../data/categories';
import { testimonials } from '../../data/testimonials';
import { toast } from '../../stores/useToastStore';
import { formatPrice } from '../../utils/format';
import type { PlantCareGuide, Product } from '../../types';
import { brand } from '../../config/brand';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HomeHero = () => {
  const reduced = useReducedMotion();
  const featured = useCatalogStore((s) => s.products.find((p) => p.slug === 'monstera-deliciosa'));
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
  const rise = {
    hidden: { opacity: 0, y: reduced ? 0 : 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  const needs = [
    { label: 'Low light', to: '/collections/shade-loving' },
    { label: 'Pet-friendly', to: '/collections/pet-friendly' },
    { label: 'Statement', to: '/collections/statement-plants' },
    { label: 'Flowering', to: '/category/flowering-plants' },
    { label: 'Balcony', to: '/collections/balcony-garden' },
    { label: 'Under Rs. 2,000', to: '/shop?max=2000' },
  ];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <svg className="hero__sketch" viewBox="0 0 400 420" fill="none" aria-hidden="true">
        <path d="M200 380C200 250 258 138 382 96c-8 124-72 228-182 284Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M200 380C160 262 98 188 16 156c16 104 72 188 184 224Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M200 380V190M200 300l96-92M200 340l-92-98M200 250l72-74" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
      </svg>

      <div className="container hero__grid">
        <motion.div className="hero__copy" variants={container} initial="hidden" animate="show">
          <motion.span variants={rise} className="hero__eyebrow">
            <i className="hero__eyebrow-dot" aria-hidden="true" />
            The Living Collection · Winter 2026
          </motion.span>
          <motion.h1 variants={rise} className="hero__title" id="hero-title">
            <span className="hero__line">Living rooms</span>
            <span className="hero__line hero__line--offset">deserve</span>
            <span className="hero__line"><span className="hero__accent">living</span> things.</span>
          </motion.h1>
          <motion.p variants={rise} className="hero__lede">
            A considered nursery of indoor and outdoor plants, handmade pots and honest care
            essentials — delivered across Pakistan with instructions that make sense.
          </motion.p>
          <motion.div variants={rise} className="hero__actions">
            <Link to="/shop" className="btn btn--primary hero__cta">
              Shop plants
              <span className="hero__cta-icon"><ArrowUpRight size={14} /></span>
            </Link>
            <Link to="/collections" className="hero__text-link">
              Explore collections <ArrowRight size={14} />
            </Link>
          </motion.div>
          <motion.dl variants={rise} className="hero__meta">
            <div><dt>50</dt><dd>living things & objects</dd></div>
            <div><dt>04</dt><dd>demo delivery cities</dd></div>
            <div><dt>4.8</dt><dd>average plant rating</dd></div>
          </motion.dl>
        </motion.div>

        <div className="hero__stage">
          <figure className="hero__frame hero__frame--main">
            <img
              src={asset('/images/hero/hero-portrait.webp')}
              alt="A monstera and fern in a cream stoneware pot on a travertine plinth"
              fetchPriority="high"
            />
          </figure>
          <figure className="hero__frame hero__frame--small">
            <img src={asset('/images/hero/hero-leaf.webp')} alt="Close-up of a glossy monstera leaf" loading="lazy" />
          </figure>

          {featured && (
            <Link to={`/product/${featured.slug}`} className="hero__specimen">
              <img src={asset(featured.images[0]?.src)} alt="" loading="lazy" />
              <span className="hero__specimen-copy">
                <span className="hero__specimen-kicker">In the collection</span>
                <span className="hero__specimen-name">{featured.name}</span>
                <span className="hero__specimen-meta">{formatPrice(featured.price)} · Easy care</span>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}

          <div className="hero__seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="sealPath" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
              <text>
                <textPath href="#sealPath">GROWN WITH PATIENCE · ISLAMABAD NURSERY · </textPath>
              </text>
            </svg>
            <Leaf size={19} strokeWidth={1.3} />
          </div>
        </div>
      </div>

      <div className="container hero__needs">
        <span className="hero__needs-label">Shop by need</span>
        <div className="hero__needs-links">
          {needs.map((need) => (
            <Link key={need.label} to={need.to} className="hero__need">
              {need.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Ticker = () => {
  const items = [
    'Living plants, packed by hand',
    'Delivery across listed cities',
    'Care cards with every plant',
    'PKR pricing, no surprises',
    'Pots that actually drain',
    'Grown and chosen in Pakistan',
  ];
  const row = (
    <div className="ticker__item" aria-hidden="true">
      {items.map((item) => <span key={item}>{item}</span>)}
    </div>
  );
  return (
    <div className="ticker" role="region" aria-label="Store highlights">
      <div className="ticker__track">{row}{row}</div>
    </div>
  );
};

export const CategoryShowcase = () => {
  const products = useCatalogStore((s) => s.products);
  return (
    <section className="section container" aria-labelledby="categories-title">
      <SectionHeading
        index="01 · Browse"
        title="Find your kind of green"
        description="Seven departments, one nursery. Every listing carries the light, water and space it actually needs."
        action={<Link to="/shop" className="link-arrow">All plants <ArrowRight size={14} /></Link>}
      />
      <h2 id="categories-title" className="visually-hidden">Plant categories</h2>
      <div className="category-grid">
        {categories.map((category, index) => {
          const count = products.filter((p) => p.category === category.slug).length;
          return (
            <Link key={category.slug} to={`/category/${category.slug}`} className="category-tile">
              <img src={asset(category.image)} alt="" loading="lazy" />
              <div className="category-tile__body">
                <div>
                  <span className="category-tile__name">{category.name}</span>
                  <span className="category-tile__count">{String(index + 1).padStart(2, '0')} · {count} items</span>
                </div>
                <span className="category-tile__arrow"><ArrowUpRight size={16} /></span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

interface ProductSectionProps {
  index: string;
  title: string;
  description?: string;
  products: Product[];
  to: string;
  linkLabel?: string;
  rail?: boolean;
}

export const ProductSection = ({ index, title, description, products, to, linkLabel = 'View all', rail = true }: ProductSectionProps) => {
  if (products.length === 0) return null;
  return (
    <section className="section container">
      <SectionHeading
        index={index}
        title={title}
        description={description}
        action={<Link to={to} className="link-arrow">{linkLabel} <ArrowRight size={14} /></Link>}
      />
      {rail ? (
        <div className="product-rail">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </section>
  );
};

interface EditorialProps {
  index: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta: { label: string; to: string };
  reverse?: boolean;
  organic?: boolean;
  caption?: string;
}

export const EditorialFeature = ({ index, title, body, image, imageAlt, cta, reverse, organic, caption }: EditorialProps) => (
  <section className="section container">
    <div className={`editorial${reverse ? ' editorial--reverse' : ''}`}>
      <div className={`editorial__media${organic ? ' editorial__media--organic' : ''}`}>
        <img src={asset(image)} alt={imageAlt} loading="lazy" />
        {caption && <span className="editorial__media-caption">{caption}</span>}
      </div>
      <div className="editorial__body">
        <span className="index-mark">{index}</span>
        <h2 className="display-sm">{title}</h2>
        <p>{body}</p>
        <Link to={cta.to} className="btn btn--outline">{cta.label} <ArrowRight size={14} /></Link>
      </div>
    </div>
  </section>
);

export const CareTeaser = ({ guides }: { guides: PlantCareGuide[] }) => (
  <section className="section container">
    <SectionHeading
      index="06 · Learn"
      title="Care notes, written plainly"
      description="No mystique, no miracle claims. Just what the plant needs and what to check first."
      action={<Link to="/plant-care-guides" className="link-arrow">All guides <ArrowRight size={14} /></Link>}
    />
    <div className="care-list">
      {guides.slice(0, 5).map((guide, i) => (
        <Link to={`/plant-care-guides/${guide.slug}`} className="care-row" key={guide.id}>
          <span className="care-row__index">{String(i + 1).padStart(2, '0')}</span>
          <span>
            <span className="care-row__title">{guide.title}</span>
            <span className="care-row__meta">{guide.topic} · {guide.readMinutes} min read</span>
          </span>
          <ArrowUpRight className="care-row__arrow" size={18} />
        </Link>
      ))}
    </div>
  </section>
);

export const TestimonialsSection = () => (
  <section className="section container">
    <SectionHeading index="07 · Notes" title="From the people who took them home" />
    <div className="quote-grid">
      {testimonials.slice(0, 4).map((t) => (
        <figure className="quote" key={t.id}>
          <span className="quote__mark" aria-hidden="true">“</span>
          <blockquote className="quote__text">{t.quote}</blockquote>
          <figcaption className="quote__author">
            <span className="quote__avatar" aria-hidden="true">{t.initials}</span>
            <span>
              <span className="quote__name">{t.name}</span>
              <span className="quote__meta" style={{ display: 'block' }}>{t.city} · {t.product}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
);

export const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="container newsletter__inner">
        <div>
          <span className="index-mark">The slow letter</span>
          <h2 className="display-sm" id="newsletter-title" style={{ marginTop: 'var(--space-3)' }}>
            Notes on growing things, once a month.
          </h2>
          <p className="muted small" style={{ marginTop: 'var(--space-3)', maxWidth: '48ch' }}>
            Seasonal care reminders, new arrivals and the occasional honest mistake from the nursery.
            No daily noise.
          </p>
        </div>
        <form
          className="newsletter__form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
              toast('Check your email', 'Enter a valid email address to subscribe.', 'error');
              return;
            }
            toast('You are on the list', 'Welcome to the slow letter.');
            setEmail('');
          }}
        >
          <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
          <input
            id="newsletter-email"
            className="input"
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn btn--primary" type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export const GalleryStrip = () => {
  const items = [
    { src: '/images/lifestyle/living-room.webp', label: 'Living room, slow light' },
    { src: '/images/lifestyle/bathroom.webp', label: 'The fern shelf' },
    { src: '/images/lifestyle/balcony.webp', label: 'Balcony, evening' },
    { src: '/images/lifestyle/desk.webp', label: 'Desk companions' },
    { src: '/images/brand/nursery.webp', label: 'At the nursery' },
  ];
  return (
    <section className="section container" aria-labelledby="gallery-title">
      <SectionHeading
        index="08 · Journal"
        title="@verdant.living"
        action={<a href={brand.social.instagram} className="link-arrow" target="_blank" rel="noreferrer">Follow along <ArrowUpRight size={14} /></a>}
      />
      <h2 id="gallery-title" className="visually-hidden">Botanical gallery</h2>
      <div className="gallery-strip">
        {items.map((item) => (
          <a key={item.src} href={brand.social.instagram} target="_blank" rel="noreferrer" aria-label={item.label}>
            <img src={asset(item.src)} alt={item.label} loading="lazy" />
            <span className="gallery-strip__label">{item.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export const SeasonalBanner = () => (
  <section className="container" style={{ paddingBlock: 'clamp(1rem, 3vw, 2rem)' }}>
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 'var(--radius-sm)',
        minHeight: 'clamp(320px, 42vw, 460px)',
        display: 'grid',
        alignItems: 'end',
        isolation: 'isolate',
        color: 'var(--footer-fg)',
        background: 'var(--footer-bg)',
      }}
    >
      <img
        src={asset('/images/lifestyle/balcony.webp')}
        alt="A balcony garden in warm evening light"
        loading="lazy"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -2 }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,16,12,.86), rgba(8,16,12,.22))', zIndex: -1 }} />
      <div style={{ padding: 'clamp(1.5rem, 4vw, 3.5rem)', maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 'var(--text-2xs)', letterSpacing: 'var(--tracking-widest)', textTransform: 'uppercase', opacity: .8 }}>Seasonal · Winter 2026</span>
        <h2 className="display-sm" style={{ color: 'var(--footer-fg)' }}>The winter care edit</h2>
        <p style={{ fontSize: 'var(--text-sm)', opacity: .85, maxWidth: '44ch' }}>
          Slower growth, lower light, drier indoor air. A short guide to adjusting water and humidity without guessing.
        </p>
        <div className="row gap-3 wrap">
          <Link to="/plant-care-guides/seasonal-plant-care-pakistan" className="btn" style={{ background: 'var(--footer-fg)', color: 'var(--footer-bg)', borderColor: 'var(--footer-fg)' }}>
            Read the guide <ArrowRight size={14} />
          </Link>
          <Link to="/collections/low-maintenance" className="btn" style={{ color: 'var(--footer-fg)', borderColor: 'rgba(246,243,231,.5)' }}>
            Shop low-maintenance
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export const BrandStatement = () => (
  <section className="section container">
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, .7fr)', gap: 'clamp(2rem, 5vw, 5rem)', alignItems: 'center' }}>
      <div className="stack gap-5" style={{ alignItems: 'flex-start' }}>
        <span className="index-mark">The nursery</span>
        <h2 className="display-md" style={{ maxWidth: '14ch' }}>Grown with patience, sold with instructions.</h2>
        <p className="lede">
          VERDANT began with a simple frustration: beautiful plants sold without honest care notes.
          We stock what we can keep alive ourselves, and we tell you what each one actually needs.
        </p>
        <Link to="/about" className="link-arrow">Our story <ArrowRight size={14} /></Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
        <img src={asset('/images/brand/story.webp')} alt="Interior of a botanical nursery greenhouse" loading="lazy" style={{ aspectRatio: '3 / 4', objectFit: 'cover', borderRadius: 'var(--radius-sm)', width: '100%' }} />
        <img src={asset('/images/brand/nursery.webp')} alt="Plant nursery storefront with crates of plants" loading="lazy" style={{ aspectRatio: '3 / 4', objectFit: 'cover', borderRadius: 'var(--radius-sm)', width: '100%', marginTop: 'var(--space-8)' }} />
      </div>
    </div>
  </section>
);

export const LeafDivider = () => (
  <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', color: 'var(--muted)' }} aria-hidden="true">
    <span className="rule" style={{ flex: 1 }} />
    <Leaf size={16} strokeWidth={1.2} />
    <span className="rule" style={{ flex: 1 }} />
  </div>
);
