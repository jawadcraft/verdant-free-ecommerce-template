import { asset } from '../../utils/asset';
import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Package, RotateCcw, Search, Truck, XCircle } from 'lucide-react';
import { useOrderStore } from '../../stores/useOrderStore';
import { useCartStore } from '../../stores/useCartStore';
import { useSeo } from '../../hooks/useSeo';
import { formatDate, formatDateTime, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/ui/Display';
import { ConfirmDialog } from '../../components/ui/Modal';
import { AccountDemoNote, AccountSectionHead } from './AccountLayout';
import { toast } from '../../stores/useToastStore';

const statuses = ['all', 'processing', 'delivered', 'cancelled'] as const;

export const AccountOrders = () => {
  const orders = useOrderStore((s) => s.orders);
  const [status, setStatus] = useState<(typeof statuses)[number]>('all');
  const myOrders = orders.filter((o) => o.customerId === 'cust-demo');
  const filtered = status === 'all' ? myOrders : myOrders.filter((o) => o.status === status);

  useSeo({ title: 'Your Orders | VERDANT', description: 'Order history and tracking for your VERDANT account.' });

  return (
    <>
      <AccountSectionHead title="Orders" description="Every demo order placed through this browser." action={<Link to="/shop" className="btn btn--outline btn--sm">Shop again</Link>} />
      <AccountDemoNote />
      <div className="tabs" role="tablist" aria-label="Filter orders" style={{ marginBottom: 'var(--space-5)' }}>
        {statuses.map((s) => (
          <button key={s} role="tab" aria-selected={status === s} className="tab" onClick={() => setStatus(s)}>
            {s === 'all' ? 'All orders' : s.replace('-', ' ')}
          </button>
        ))}
      </div>
      <div className="account-panel">
        <div className="account-panel__body account-panel__body--flush">
          {filtered.length === 0 && <p className="small muted" style={{ padding: 'var(--space-6)' }}>No orders in this state. Place a demo order at checkout to see it here.</p>}
          {filtered.map((order) => (
            <div className="order-row" key={order.id}>
              <div>
                <div className="order-row__ref">{order.reference}</div>
                <div className="order-row__meta">{formatDate(order.createdAt)} · {order.paymentMethodLabel}</div>
              </div>
              <div className="order-row__items">
                {order.items.slice(0, 4).map((item) => (
                  <img key={item.productId} src={asset(item.image)} alt="" />
                ))}
              </div>
              <div>
                <div className="small">{formatPrice(order.total)}</div>
                <StatusBadge status={order.status} />
              </div>
              <div className="order-row__actions">
                <Link to={`/account/orders/${order.id}`} className="btn btn--outline btn--sm">Details</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export const AccountOrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id));
  const { cancelOrder, requestReturn } = useOrderStore();
  const add = useCartStore((s) => s.add);
  const [dialog, setDialog] = useState<'cancel' | 'return' | null>(null);

  useSeo({ title: order ? `Order ${order.reference} | VERDANT` : 'Order | VERDANT', description: 'Order details and tracking.' });

  if (!order) return <Navigate to="/404" replace />;

  const canCancel = ['placed', 'processing'].includes(order.status);
  const canReturn = order.status === 'delivered';

  return (
    <>
      <Link to="/account/orders" className="link-arrow" style={{ marginBottom: 'var(--space-5)', borderBottom: 0 }}><ArrowLeft size={14} /> All orders</Link>
      <AccountSectionHead
        title={order.reference}
        description={`Placed ${formatDateTime(order.createdAt)}`}
        action={<StatusBadge status={order.status} />}
      />
      <AccountDemoNote />

      <div className="account-grid-2">
        <section className="account-panel">
          <div className="account-panel__head"><h2>Items</h2><span className="tiny muted">{order.items.length} products</span></div>
          <div className="account-panel__body account-panel__body--flush">
            {order.items.map((item) => (
              <div className="order-row" key={item.productId} style={{ gridTemplateColumns: '44px 1fr auto' }}>
                <img src={asset(item.image)} alt="" className="table__thumb" style={{ width: 44, height: 52 }} />
                <div>
                  <div className="small">{item.name}</div>
                  <div className="order-row__meta">Qty {item.quantity} · {formatPrice(item.price)}</div>
                </div>
                <div className="small">{formatPrice(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>
          <div className="account-panel__body stack gap-2" style={{ borderTop: '1px solid var(--line)' }}>
            <div className="summary-row"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            {order.discount > 0 && <div className="summary-row" style={{ color: 'var(--success)' }}><span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span><span>− {formatPrice(order.discount)}</span></div>}
            <div className="summary-row"><span>Delivery · {order.shippingMethodLabel}</span><span>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span></div>
            <div className="summary-row summary-row--total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>
        </section>

        <div className="stack gap-4">
          <section className="account-panel">
            <div className="account-panel__head"><h2>Tracking</h2><Link to="/account/track-order" className="tiny muted" style={{ textDecoration: 'underline' }}>Track</Link></div>
            <div className="account-panel__body">
              <div className="timeline">
                {order.timeline.map((entry) => (
                  <div className={`timeline__item${entry.done ? ' timeline__item--done' : ''}`} key={entry.label}>
                    <span className="timeline__dot" />
                    <div>
                      <div className="timeline__label">{entry.label}</div>
                      <div className="timeline__date">{entry.at ? formatDateTime(entry.at) : 'Pending'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="account-panel">
            <div className="account-panel__head"><h2>Delivery</h2></div>
            <div className="account-panel__body small muted stack gap-2">
              <span className="row gap-2" style={{ color: 'var(--ink)' }}><MapPin size={14} /> {order.address.fullName}</span>
              <span>{order.address.street}, {order.address.area}<br />{order.address.city} {order.address.postalCode ?? ''}</span>
              <span>{order.phone}</span>
              <span className="row gap-2"><Truck size={14} /> {order.shippingMethodLabel}</span>
              <span className="row gap-2"><Package size={14} /> {order.paymentMethodLabel}</span>
            </div>
          </section>

          <section className="account-panel">
            <div className="account-panel__head"><h2>Actions</h2></div>
            <div className="account-panel__body stack gap-3">
              <button className="btn btn--outline btn--block btn--sm" onClick={() => { order.items.forEach((i) => add(i.productId, i.quantity)); toast('Added to cart', 'Items from this order'); navigate('/cart'); }}>
                <RotateCcw size={14} /> Reorder these items
              </button>
              {canCancel && <button className="btn btn--danger btn--block btn--sm" onClick={() => setDialog('cancel')}><XCircle size={14} /> Cancel order</button>}
              {canReturn && <button className="btn btn--outline btn--block btn--sm" onClick={() => setDialog('return')}><RotateCcw size={14} /> Request a return</button>}
              <Link to="/contact" className="btn btn--ghost btn--block btn--sm">Ask about this order <ArrowRight size={14} /></Link>
            </div>
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={dialog === 'cancel'}
        title="Cancel this order?"
        message="This demo will mark the order cancelled. In a real store, cancellation depends on fulfilment status."
        confirmLabel="Cancel order"
        onClose={() => setDialog(null)}
        onConfirm={() => { cancelOrder(order.id); toast('Order cancelled', order.reference, 'info'); }}
      />
      <ConfirmDialog
        open={dialog === 'return'}
        title="Request a return?"
        message="This demo records a return request. A real store would review photos and arrange pickup."
        confirmLabel="Request return"
        onClose={() => setDialog(null)}
        onConfirm={() => { requestReturn(order.id); toast('Return requested', 'Our team would review this within 48 hours.', 'info'); }}
      />
    </>
  );
};

export const TrackOrder = () => {
  const orders = useOrderStore((s) => s.orders);
  const [reference, setReference] = useState('');
  const [searched, setSearched] = useState(false);
  const myOrders = orders.filter((o) => o.customerId === 'cust-demo');
  const found = orders.find((o) => o.reference.toLowerCase() === reference.trim().toLowerCase() || o.id === reference.trim());

  useSeo({ title: 'Track Your Order | VERDANT', description: 'Follow a VERDANT demo order through its fulfilment timeline.' });

  return (
    <>
      <AccountSectionHead title="Track an order" description="Enter your order reference to see where it is." />
      <AccountDemoNote />
      <div className="track-order stack gap-4">
        <form
          className="row gap-2 wrap"
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
        >
          <label htmlFor="track-ref" className="visually-hidden">Order reference</label>
          <input id="track-ref" className="input" style={{ maxWidth: 320 }} placeholder="e.g. VD-2026-0912" value={reference} onChange={(e) => setReference(e.target.value)} />
          <button className="btn btn--primary" type="submit"><Search size={15} /> Track</button>
        </form>
        <div className="row gap-2 wrap">
          <span className="tiny muted">Try:</span>
          {myOrders.map((o) => <button key={o.id} className="chip" onClick={() => { setReference(o.reference); setSearched(true); }}>{o.reference}</button>)}
        </div>

        {searched && !found && <p className="field__error" role="alert">No order found with that reference in this browser. Demo orders live in this browser only.</p>}

        {searched && found && (
          <div className="stack gap-4" style={{ borderTop: '1px solid var(--line)', paddingTop: 'var(--space-5)' }}>
            <div className="row between wrap gap-3">
              <div>
                <div className="serif" style={{ fontSize: 'var(--text-xl)' }}>{found.reference}</div>
                <div className="tiny muted">Placed {formatDate(found.createdAt)} · {formatPrice(found.total)}</div>
              </div>
              <StatusBadge status={found.status} />
            </div>
            <div className="timeline">
              {found.timeline.map((entry) => (
                <div className={`timeline__item${entry.done ? ' timeline__item--done' : ''}`} key={entry.label}>
                  <span className="timeline__dot" />
                  <div>
                    <div className="timeline__label">{entry.label}</div>
                    <div className="timeline__date">{entry.at ? formatDateTime(entry.at) : 'Pending'}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="tiny muted">Demonstration tracking only. Real carrier tracking requires a logistics integration.</p>
            <Link to={`/account/orders/${found.id}`} className="link-arrow" style={{ alignSelf: 'flex-start' }}>Open order details <ArrowRight size={13} /></Link>
          </div>
        )}
      </div>
    </>
  );
};
