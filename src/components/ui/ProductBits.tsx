import { Minus, Plus, Star } from 'lucide-react';
import { formatPrice } from '../../utils/format';
import type { Product } from '../../types';

export const Price = ({ value, compareAt, currentClass }: { value: number; compareAt?: number; currentClass?: string }) => (
  <span className="price">
    <span className={currentClass ?? 'price__current'}>{formatPrice(value)}</span>
    {compareAt && compareAt > value && <span className="price__compare">{formatPrice(compareAt)}</span>}
  </span>
);

export const Rating = ({ value, count, showValue = true }: { value: number; count?: number; showValue?: boolean }) => {
  const rounded = Math.round(value);
  return (
    <span className="rating" aria-label={`Rated ${value.toFixed(1)} out of 5${count ? ` from ${count} reviews` : ''}`}>
      <span className="rating__stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} size={13} fill={i <= rounded ? 'currentColor' : 'none'} strokeWidth={1.5} />
        ))}
      </span>
      {showValue && <span>{value.toFixed(1)}{count ? ` (${count})` : ''}</span>}
    </span>
  );
};

export const StockNote = ({ stock, low = 6 }: { stock: number; low?: number }) => {
  if (stock <= 0) return <span className="stock-note stock-note--out">Sold out</span>;
  if (stock <= low) return <span className="stock-note stock-note--low">Only {stock} left</span>;
  return <span className="stock-note">In stock</span>;
};

export const ProductBadges = ({ product }: { product: Product }) => (
  <>
    {product.compareAtPrice && product.compareAtPrice > product.price && (
      <span className="badge badge--sale">Sale</span>
    )}
    {product.isNew && <span className="badge">New</span>}
    {product.bestseller && !product.isNew && <span className="badge badge--soft">Bestseller</span>}
    {product.stock <= 0 && <span className="badge badge--muted">Sold out</span>}
  </>
);

interface QtyProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export const QuantityStepper = ({ value, onChange, min = 1, max = 99, label = 'Quantity' }: QtyProps) => (
  <div className="qty" role="group" aria-label={label}>
    <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Decrease quantity">
      <Minus size={15} />
    </button>
    <span aria-live="polite">{value}</span>
    <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Increase quantity">
      <Plus size={15} />
    </button>
  </div>
);
