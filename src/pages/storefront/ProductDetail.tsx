import { asset, assetUrl } from '../../utils/asset';
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Droplets,
  Flower2,
  Gauge,
  Home,
  Leaf,
  Maximize2,
  Mountain,
  PawPrint,
  Ruler,
  ShieldAlert,
  ShoppingBag,
  Sun,
  Thermometer,
  Wind,
  X,
  Heart,
  Scale,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { Breadcrumbs, Accordion, SmartImage } from '../../components/ui/Display';
import { Price, Rating, StockNote, QuantityStepper, ProductBadges } from '../../components/ui/ProductBits';
import { ProductGrid } from '../../components/products/ProductCard';
import { useCartStore } from '../../stores/useCartStore';
import { useWishlistStore, useCompareStore, useRecentStore, COMPARE_LIMIT } from '../../stores/useListStore';
import { toast } from '../../stores/useToastStore';
import { categoryBySlug } from '../../data/categories';
import { difficultyLabel, formatPrice, lightLabel, placementLabel, waterLabel } from '../../utils/format';
import { shippingPolicy } from '../../config/shipping';

const CareFact = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="care-fact">
    {icon}
    <div>
      <div className="care-fact__label">{label}</div>
      <div className="care-fact__value">{value}</div>
    </div>
  </div>
);

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const products = useCatalogStore((s) => s.products);
  const guides = useCatalogStore((s) => s.guides);
  const product = products.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightbox, setLightbox] = useState(false);

  const add = useCartStore((s) => s.add);
  const wishlist = useWishlistStore();
  const compare = useCompareStore();
  const pushRecent = useRecentStore((s) => s.push);

  useEffect(() => {
    if (product) {
      pushRecent(product.id);
      setActiveImage(0);
      setQuantity(1);
    }
  }, [product, pushRecent]);

  useSeo({
    title: product?.seoTitle ?? 'Product | VERDANT',
    description: product?.seoDescription ?? 'A considered plant or object from VERDANT.',
    canonicalPath: `/product/${slug ?? ''}`,
    image: product?.images[0]?.src,
    type: 'product',
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.seoDescription,
          sku: product.sku,
          image: product.images.map((i) => assetUrl(i.src)),
          brand: { '@type': 'Brand', name: 'VERDANT' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'PKR',
            price: product.price,
            availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          },
        }
      : undefined,
  });

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && (p.category === product.category || p.collections.some((c) => product.collections.includes(c))))
      .slice(0, 4);
  }, [product, products]);

  const relatedGuides = useMemo(() => {
    if (!product) return [];
    const direct = guides.filter((g) => g.relatedProductSlugs.includes(product.slug));
    const fallback = guides.filter((g) => !direct.includes(g));
    return [...direct, ...fallback].slice(0, 2);
  }, [product, guides]);

  if (!product) return <Navigate to="/404" replace />;

  const category = categoryBySlug(product.category);
  const a = product.attributes;

  const addToCart = (buyNow = false) => {
    if (product.stock <= 0) {
      toast('Sold out', `${product.name} is currently out of stock.`, 'error');
      return;
    }
    add(product.id, quantity);
    toast('Added to cart', `${product.name} × ${quantity}`);
    if (buyNow) navigate('/checkout');
  };

  const petLabel = a?.petSafe === true ? 'Listed pet-safe' : a?.petSafe === false ? 'Toxic if chewed' : 'Not verified';

  return (
    <>
      <div className="container" style={{ paddingTop: 'var(--space-5)' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            category ? { label: category.name, to: `/category/${category.slug}` } : { label: 'Collection', to: '/shop' },
            { label: product.name },
          ]}
        />
      </div>

      <article className="product-detail container">
        <div className="gallery">
          <div className="gallery__main">
            <SmartImage src={product.images[activeImage]?.src ?? ''} alt={product.images[activeImage]?.alt ?? product.name} eager />
            <span className="gallery__count">{activeImage + 1} / {product.images.length}</span>
            <button className="gallery__zoom" onClick={() => setLightbox(true)} aria-label="Open full-size image">
              <Maximize2 size={16} />
            </button>
          </div>
          <div className="gallery__thumbs" role="tablist" aria-label="Product images">
            {product.images.map((img, i) => (
              <button
                key={`${img.src}-${i}`}
                className="gallery__thumb"
                aria-current={i === activeImage}
                onClick={() => setActiveImage(i)}
                aria-label={`Show image ${i + 1}: ${img.alt}`}
              >
                <img src={asset(img.src)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          <div className="product-info__head">
            <span className="label">{product.productType} · {category?.name}</span>
            <h1 className="product-title">{product.name}</h1>
            <div className="row gap-4 wrap">
              {a?.botanicalName && <em className="product-botanical">{a.botanicalName}</em>}
              <Rating value={product.rating} count={product.reviewCount} />
            </div>
          </div>

          <div className="product-price-row">
            <Price value={product.price} compareAt={product.compareAtPrice} currentClass="price__current" />
            <StockNote stock={product.stock} />
            <div className="row gap-2 wrap"><ProductBadges product={product} /></div>
          </div>

          <p className="product-desc">{product.description}</p>

          {a && (
            <div className="care-facts">
              <CareFact icon={<Sun size={17} />} label="Light" value={lightLabel[a.light]} />
              <CareFact icon={<Droplets size={17} />} label="Water" value={waterLabel[a.water]} />
              {a.humidity && <CareFact icon={<Wind size={17} />} label="Humidity" value={`${a.humidity} humidity`} />}
              {a.soil && <CareFact icon={<Mountain size={17} />} label="Soil" value={a.soil} />}
              {a.matureSize && <CareFact icon={<Ruler size={17} />} label="Mature size" value={a.matureSize} />}
              {a.potSize && <CareFact icon={<Leaf size={17} />} label="Pot size" value={a.potSize} />}
              <CareFact icon={<Gauge size={17} />} label="Care level" value={difficultyLabel[a.difficulty]} />
              <CareFact icon={<Home size={17} />} label="Placement" value={placementLabel[a.placement]} />
              <CareFact
                icon={<PawPrint size={17} />}
                label="Pet safety"
                value={petLabel}
              />
              {a.temperature && <CareFact icon={<Thermometer size={17} />} label="Temperature" value={a.temperature} />}
            </div>
          )}

          {!a && (
            <dl className="spec-list">
              {product.specifications.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="product-buy">
            <div className="product-buy__row">
              <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
              <button className="btn btn--primary" onClick={() => addToCart()} disabled={product.stock <= 0}>
                <ShoppingBag size={15} /> {product.stock > 0 ? 'Add to cart' : 'Sold out'}
              </button>
              <button className="btn btn--outline" onClick={() => addToCart(true)} disabled={product.stock <= 0}>
                Buy now
              </button>
            </div>
            <div className="product-secondary-actions">
              <button
                aria-pressed={wishlist.has(product.id)}
                onClick={() => {
                  wishlist.toggle(product.id);
                  toast(wishlist.has(product.id) ? 'Removed from wishlist' : 'Saved to wishlist', product.name, 'info');
                }}
              >
                <Heart size={15} fill={wishlist.has(product.id) ? 'currentColor' : 'none'} />
                {wishlist.has(product.id) ? 'Saved' : 'Save to wishlist'}
              </button>
              <button
                aria-pressed={compare.has(product.id)}
                onClick={() => {
                  if (!compare.has(product.id) && compare.productIds.length >= COMPARE_LIMIT) {
                    toast('Compare list is full', `You can compare up to ${COMPARE_LIMIT} products.`, 'error');
                    return;
                  }
                  compare.toggle(product.id);
                  toast(compare.has(product.id) ? 'Removed from compare' : 'Added to compare', product.name, 'info');
                }}
              >
                <Scale size={15} />
                {compare.has(product.id) ? 'In compare' : 'Compare'}
              </button>
              {product.sku && <span style={{ marginLeft: 'auto' }} className="tiny muted">SKU {product.sku}</span>}
            </div>
          </div>

          <div className="delivery-note">
            <div className="delivery-note__row"><Truck size={15} /><span>Standard delivery {formatPrice(350)} · 3–5 working days. Complimentary over {formatPrice(8000)}.</span></div>
            <div className="delivery-note__row"><Leaf size={15} /><span>Living plants are packed with root-zone protection and a care card.</span></div>
            <div className="delivery-note__row"><RotateCcw size={15} /><span>7-day damage support. See our <Link to="/returns" style={{ textDecoration: 'underline' }}>returns policy</Link>.</span></div>
          </div>

          <Accordion
            defaultOpen="details"
            items={[
              {
                id: 'details',
                title: 'Details & specifications',
                content: (
                  <div className="prose">
                    <p>{product.description}</p>
                    {product.details.length > 0 && (
                      <ul>
                        {product.details.map((d) => <li key={d}>{d}</li>)}
                      </ul>
                    )}
                    <dl className="spec-list" style={{ marginTop: 'var(--space-4)' }}>
                      {product.specifications.map((spec) => (
                        <div key={spec.label}>
                          <dt>{spec.label}</dt>
                          <dd>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ),
              },
              ...(a
                ? [{
                    id: 'care',
                    title: 'Care guidance',
                    content: (
                      <div className="prose">
                        {a.wateringGuidance && <p><strong>Watering.</strong> {a.wateringGuidance}</p>}
                        {a.sunlightGuidance && <p><strong>Light.</strong> {a.sunlightGuidance}</p>}
                        {a.soil && <p><strong>Soil.</strong> {a.soil}</p>}
                        {a.temperature && <p><strong>Temperature.</strong> {a.temperature}</p>}
                        {a.seasonal && <p><strong>Seasonal note.</strong> {a.seasonal}</p>}
                        {!a.wateringGuidance && !a.sunlightGuidance && <p>See the care card included with your plant.</p>}
                      </div>
                    ),
                  }]
                : []),
              {
                id: 'delivery',
                title: 'Delivery & living-plant handling',
                content: (
                  <div className="prose">
                    <p>{shippingPolicy.packaging}</p>
                    <ul>{shippingPolicy.livePlantNotes.map((n) => <li key={n}>{n}</li>)}</ul>
                    <p className="tiny muted">Coverage: {shippingPolicy.coverage}</p>
                  </div>
                ),
              },
              {
                id: 'safety',
                title: 'Pet & child safety',
                content: (
                  <div className="prose">
                    <p>
                      {a?.petSafe === true
                        ? 'This plant is commonly listed as non-toxic to cats and dogs. Even so, ingestion can cause stomach upset; keep it out of reach and check with your vet if you are concerned.'
                        : a?.petSafe === false
                          ? 'This plant is listed as toxic to pets if chewed. Place it where cats, dogs and children cannot reach it, and contact your vet if ingestion is suspected.'
                          : 'Pet-safety status for this product has not been verified. Keep it out of reach of pets and children, and check with your vet before bringing it into a pet household.'}
                    </p>
                    <p className="tiny muted">This is general information, not veterinary advice.</p>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </article>

      {relatedGuides.length > 0 && (
        <section className="section--tight container" style={{ paddingBottom: 'var(--space-8)' }}>
          <div className="row between wrap gap-4" style={{ borderTop: '1px solid var(--line)', paddingTop: 'var(--space-6)' }}>
            <h2 className="display-sm" style={{ fontSize: 'var(--text-2xl)' }}>Care notes for this one</h2>
            <Link to="/plant-care-guides" className="link-arrow">All guides <ArrowRight size={14} /></Link>
          </div>
          <div className="row gap-4 wrap" style={{ marginTop: 'var(--space-5)' }}>
            {relatedGuides.map((g) => (
              <Link key={g.id} to={`/plant-care-guides/${g.slug}`} className="panel" style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <span className="label">{g.topic} · {g.readMinutes} min</span>
                <span className="serif" style={{ fontSize: 'var(--text-lg)' }}>{g.title}</span>
                <span className="tiny muted">{g.excerpt}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section container">
          <div className="row between wrap gap-4" style={{ marginBottom: 'var(--space-6)' }}>
            <h2 className="display-sm" style={{ fontSize: 'var(--text-2xl)' }}>Good alongside</h2>
            <Link to="/shop" className="link-arrow">Shop all <ArrowRight size={14} /></Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button className="icon-btn icon-btn--bordered lightbox__close" onClick={() => setLightbox(false)} aria-label="Close image viewer">
            <X size={20} />
          </button>
          <img className="lightbox__img" src={asset(product.images[activeImage]?.src)} alt={product.images[activeImage]?.alt ?? product.name} />
          <div className="lightbox__nav">
            <button className="btn btn--outline btn--sm" onClick={() => setActiveImage((i) => (i - 1 + product.images.length) % product.images.length)}>
              <ArrowLeft size={14} /> Prev
            </button>
            <span className="tag">{activeImage + 1} / {product.images.length}</span>
            <button className="btn btn--outline btn--sm" onClick={() => setActiveImage((i) => (i + 1) % product.images.length)}>
              Next <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {product.attributes?.flowering && (
        <div className="container" style={{ paddingBottom: 'var(--space-8)' }}>
          <p className="row gap-2 tiny muted"><Flower2 size={14} /> Flowering plant · seasonal bloom may vary</p>
        </div>
      )}
      {product.stock > 0 && (
        <div className="visually-hidden" aria-live="polite">
          <Check /> {product.name} is in stock.
        </div>
      )}
      {product.stock <= 0 && <ShieldAlert className="visually-hidden" aria-hidden="true" />}
    </>
  );
};

export default ProductDetail;
