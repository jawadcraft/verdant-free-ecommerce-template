import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { computeCartTotals } from '../../utils/cart';
import { formatPrice } from '../../utils/format';
import { useSeo } from '../../hooks/useSeo';
import { Breadcrumbs, EmptyState, SmartImage } from '../../components/ui/Display';
import { QuantityStepper } from '../../components/ui/ProductBits';
import { CouponForm } from '../../components/cart/CouponForm';
import { shippingMethods } from '../../config/shipping';

const Cart = () => {
  const { lines, couponCode, shippingMethodId, setShippingMethod, setQuantity, remove } = useCartStore();
  const products = useCatalogStore((s) => s.products);
  const coupons = useCatalogStore((s) => s.coupons);
  const totals = computeCartTotals({ lines, products, coupons, couponCode, shippingMethodId });
  const freeShippingGap = Math.max(0, 8000 - totals.subtotal);

  useSeo({
    title: 'Your Cart | VERDANT',
    description: 'Review the plants and objects in your VERDANT cart before checkout.',
    canonicalPath: '/cart',
  });

  return (
    <>
      <section className="page-hero container" style={{ paddingBottom: 'var(--space-4)' }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
        <h1 className="page-hero__title" style={{ marginTop: 'var(--space-4)' }}>Your cart</h1>
      </section>

      <div className="container">
        {totals.items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag size={30} strokeWidth={1.2} />}
            title="Nothing in the cart yet"
            description="The collection is open. Start with something forgiving, or browse the full nursery."
            action={<Link to="/shop" className="btn btn--primary">Shop the collection</Link>}
          />
        ) : (
          <div className="cart-layout">
            <div>
              <div className="cart-lines">
                {totals.items.map(({ product, quantity, lineTotal }) => (
                  <div className="cart-line" key={product.id}>
                    <Link to={`/product/${product.slug}`}>
                      <SmartImage src={product.images[0]?.src ?? ''} alt={product.images[0]?.alt ?? product.name} />
                    </Link>
                    <div className="cart-line__body">
                      <Link to={`/product/${product.slug}`} className="cart-line__name">{product.name}</Link>
                      <span className="cart-line__meta">{product.productType} · {formatPrice(product.price)}</span>
                      <div className="cart-line__actions">
                        <QuantityStepper value={quantity} max={Math.max(1, product.stock)} onChange={(q) => setQuantity(product.id, q)} />
                        <button className="row gap-1 tiny muted" onClick={() => remove(product.id)} style={{ textDecoration: 'underline' }}>
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                      {product.stock < quantity && <span className="field__error">Only {product.stock} available; quantity will be adjusted at checkout.</span>}
                    </div>
                    <div className="cart-line__price">
                      <strong>{formatPrice(lineTotal)}</strong>
                      <span className="tiny muted">{quantity} × {formatPrice(product.price)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="row between wrap gap-4" style={{ marginTop: 'var(--space-5)' }}>
                <Link to="/shop" className="link-arrow"><ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} /> Continue shopping</Link>
                <span className="tiny muted">Prices include applicable taxes as displayed.</span>
              </div>
            </div>

            <aside className="summary-card" aria-label="Order summary">
              <h2>Order summary</h2>
              {freeShippingGap > 0 ? (
                <p className="tiny muted">Add {formatPrice(freeShippingGap)} more for complimentary standard delivery.</p>
              ) : (
                <p className="tiny" style={{ color: 'var(--success)' }}>You qualify for complimentary standard delivery.</p>
              )}
              <CouponForm subtotal={totals.subtotal} />
              <div className="field">
                <label className="field__label" htmlFor="cart-shipping">Delivery method</label>
                <select
                  id="cart-shipping"
                  className="select"
                  value={shippingMethodId}
                  onChange={(e) => setShippingMethod(e.target.value)}
                >
                  {shippingMethods.filter((m) => m.enabled).map((m) => (
                    <option key={m.id} value={m.id}>{m.label} · {m.price === 0 ? 'Free' : formatPrice(m.price)}</option>
                  ))}
                </select>
              </div>
              <div className="summary-rows">
                <div className="summary-row"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
                {totals.discount > 0 && <div className="summary-row" style={{ color: 'var(--success)' }}><span>Discount ({totals.coupon?.code})</span><span>− {formatPrice(totals.discount)}</span></div>}
                <div className="summary-row"><span>Delivery</span><span>{totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</span></div>
                <div className="summary-row summary-row--total"><span>Total</span><span>{formatPrice(totals.total)}</span></div>
              </div>
              <Link to="/checkout" className="btn btn--primary btn--block">
                Proceed to checkout <ArrowRight size={15} />
              </Link>
              <p className="tiny muted" style={{ textAlign: 'center' }}>Demo checkout · no payment is taken</p>
            </aside>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
