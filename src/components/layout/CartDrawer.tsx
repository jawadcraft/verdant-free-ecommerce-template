import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { Drawer } from '../ui/Modal';
import { SmartImage, EmptyState } from '../ui/Display';
import { QuantityStepper } from '../ui/ProductBits';
import { useUiStore } from '../../stores/useUiStore';
import { useCartStore, cartCount } from '../../stores/useCartStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { formatPrice } from '../../utils/format';
import { site } from '../../config/site';

export const CartDrawer = () => {
  const { cartOpen, setCartOpen } = useUiStore();
  const { lines, setQuantity, remove } = useCartStore();
  const products = useCatalogStore((s) => s.products);
  const cartLines = lines
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((entry) => entry.product);

  const subtotal = cartLines.reduce((sum, { line, product }) => sum + (product?.price ?? 0) * line.quantity, 0);
  const shippingEstimate = subtotal >= site.freeShippingThreshold ? 0 : 350;

  return (
    <Drawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title={`Your cart (${cartCount(lines)})`}
      footer={
        cartLines.length > 0 ? (
          <>
            <div className="cart-drawer__summary">
              <div className="cart-drawer__row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="cart-drawer__row">
                <span>Standard delivery {shippingEstimate === 0 ? '' : '(est.)'}</span>
                <span>{shippingEstimate === 0 ? 'Complimentary' : formatPrice(shippingEstimate)}</span>
              </div>
              <div className="cart-drawer__row cart-drawer__row--total"><span>Estimated total</span><span>{formatPrice(subtotal + shippingEstimate)}</span></div>
            </div>
            <div className="stack gap-2">
              <Link to="/checkout" className="btn btn--primary btn--block" onClick={() => setCartOpen(false)}>
                Checkout <ArrowRight size={15} />
              </Link>
              <Link to="/cart" className="btn btn--outline btn--block" onClick={() => setCartOpen(false)}>
                View cart
              </Link>
            </div>
          </>
        ) : undefined
      }
    >
      {cartLines.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={28} strokeWidth={1.2} />}
          title="Your cart is empty"
          description="Plants, pots and quiet essentials are waiting in the collection."
          action={<Link to="/shop" className="btn btn--primary" onClick={() => setCartOpen(false)}>Shop the collection</Link>}
        />
      ) : (
        <div>
          {cartLines.map(({ line, product }) =>
            product ? (
              <div className="cart-drawer__line" key={product.id}>
                <SmartImage src={product.images[0]?.src ?? ''} alt={product.images[0]?.alt ?? product.name} />
                <div>
                  <Link to={`/product/${product.slug}`} className="cart-drawer__name" onClick={() => setCartOpen(false)}>
                    {product.name}
                  </Link>
                  <div className="cart-drawer__meta">{formatPrice(product.price)} · {product.productType}</div>
                  <div className="row gap-3" style={{ marginTop: 'var(--space-2)' }}>
                    <QuantityStepper value={line.quantity} max={Math.max(1, product.stock)} onChange={(q) => setQuantity(product.id, q)} />
                  </div>
                  <button className="cart-drawer__remove row gap-1" onClick={() => remove(product.id)}>
                    <Trash2 size={11} /> Remove
                  </button>
                </div>
                <span className="small" style={{ whiteSpace: 'nowrap' }}>{formatPrice(product.price * line.quantity)}</span>
              </div>
            ) : null,
          )}
        </div>
      )}
    </Drawer>
  );
};
