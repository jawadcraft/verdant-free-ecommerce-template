import { Eye, Heart, Leaf, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { SmartImage } from '../ui/Display';
import { Price, ProductBadges, StockNote } from '../ui/ProductBits';
import { useCartStore } from '../../stores/useCartStore';
import { useWishlistStore, useCompareStore, COMPARE_LIMIT } from '../../stores/useListStore';
import { useUiStore } from '../../stores/useUiStore';
import { toast } from '../../stores/useToastStore';
import { categoryBySlug } from '../../data/categories';
import { cn } from '../../utils/format';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const addToCart = useCartStore((s) => s.add);
  const wishlist = useWishlistStore();
  const compare = useCompareStore();
  const setQuickView = useUiStore((s) => s.setQuickView);
  const category = categoryBySlug(product.category);

  const handleAdd = () => {
    if (product.stock <= 0) {
      toast('Sold out', `${product.name} is currently out of stock.`, 'error');
      return;
    }
    addToCart(product.id);
    toast('Added to cart', product.name);
  };

  const handleWishlist = () => {
    wishlist.toggle(product.id);
    toast(
      wishlist.has(product.id) ? 'Removed from wishlist' : 'Saved to wishlist',
      product.name,
      wishlist.has(product.id) ? 'info' : 'success',
    );
  };

  const handleCompare = () => {
    if (!compare.has(product.id) && compare.productIds.length >= COMPARE_LIMIT) {
      toast('Compare list is full', `You can compare up to ${COMPARE_LIMIT} products.`, 'error');
      return;
    }
    compare.toggle(product.id);
    toast(compare.has(product.id) ? 'Removed from compare' : 'Added to compare', product.name, 'info');
  };

  return (
    <article className="product-card" style={index !== undefined ? { animationDelay: `${Math.min(index, 8) * 45}ms` } : undefined}>
      <div className="product-card__media">
        <Link to={`/product/${product.slug}`} aria-label={product.name}>
          <SmartImage src={product.images[0]?.src ?? ''} alt={product.images[0]?.alt ?? product.name} />
        </Link>
        <div className="product-card__badges">
          <ProductBadges product={product} />
        </div>
        <div className="product-card__actions">
          <button
            className="product-card__action"
            onClick={handleWishlist}
            aria-pressed={wishlist.has(product.id)}
            aria-label={wishlist.has(product.id) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            title="Wishlist"
          >
            <Heart size={16} fill={wishlist.has(product.id) ? 'currentColor' : 'none'} />
          </button>
          <button className="product-card__action" onClick={() => setQuickView(product.id)} aria-label={`Quick view ${product.name}`} title="Quick view">
            <Eye size={16} />
          </button>
          <button className="product-card__action" onClick={handleCompare} aria-pressed={compare.has(product.id)} aria-label={`Compare ${product.name}`} title="Compare">
            <Leaf size={16} />
          </button>
          <button className="product-card__action" onClick={handleAdd} aria-label={`Add ${product.name} to cart`} title="Add to cart">
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{category?.shortName ?? product.productType}</span>
        <h3 className="product-card__name">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__subtitle">{product.subtitle}</p>
        <div className="product-card__foot">
          <Price value={product.price} compareAt={product.compareAtPrice} />
          <StockNote stock={product.stock} />
        </div>
      </div>
    </article>
  );
};

export const ProductGrid = ({ products, className }: { products: Product[]; className?: string }) => (
  <div className={cn('product-grid', className)}>
    {products.map((product, i) => (
      <ProductCard product={product} index={i} key={product.id} />
    ))}
  </div>
);
