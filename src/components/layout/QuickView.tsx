import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SmartImage } from '../ui/Display';
import { Price, Rating, StockNote } from '../ui/ProductBits';
import { useUiStore } from '../../stores/useUiStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useCartStore } from '../../stores/useCartStore';
import { toast } from '../../stores/useToastStore';

export const QuickView = () => {
  const { quickViewId, setQuickView } = useUiStore();
  const product = useCatalogStore((s) => s.products.find((p) => p.id === quickViewId));
  const add = useCartStore((s) => s.add);
  const close = () => setQuickView(null);

  return (
    <Modal open={Boolean(product)} onClose={close} title={product?.name} wide>
      {product && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1fr)', gap: 'var(--space-6)' }} className="quickview-grid">
          <SmartImage
            src={product.images[0]?.src ?? ''}
            alt={product.images[0]?.alt ?? product.name}
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
          />
          <div className="stack gap-4">
            <span className="label">{product.productType}</span>
            <h3 className="display-sm" style={{ fontSize: 'var(--text-3xl)' }}>{product.name}</h3>
            <div className="row gap-4 wrap">
              <Price value={product.price} compareAt={product.compareAtPrice} />
              <Rating value={product.rating} count={product.reviewCount} />
              <StockNote stock={product.stock} />
            </div>
            <p className="muted small" style={{ lineHeight: 1.7 }}>{product.description}</p>
            <div className="row gap-3 wrap">
              <button
                className="btn btn--primary"
                onClick={() => {
                  if (product.stock <= 0) return toast('Sold out', product.name, 'error');
                  add(product.id);
                  toast('Added to cart', product.name);
                  close();
                }}
              >
                <ShoppingBag size={15} /> Add to cart
              </button>
              <Link to={`/product/${product.slug}`} className="btn btn--outline" onClick={close}>
                Full details <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
