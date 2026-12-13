import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Heart,
  MapPin,
  Package,
  RotateCcw,
  Settings,
  Star,
  Truck,
} from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useOrderStore } from '../../stores/useOrderStore';
import { useWishlistStore } from '../../stores/useListStore';
import { useReviewStore } from '../../stores/useReviewStore';
import { useSeo } from '../../hooks/useSeo';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/ui/Display';
import { AccountDemoNote, AccountSectionHead } from './AccountLayout';

const AccountOverview = () => {
  const customer = useAuthStore((s) => s.customer);
  const orders = useOrderStore((s) => s.orders);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const reviews = useReviewStore((s) => s.reviews);

  useSeo({ title: 'Your Account | VERDANT', description: 'Your VERDANT account overview, orders and saved plants.' });

  const myOrders = orders.filter((o) => o.customerId === 'cust-demo');
  const openOrders = myOrders.filter((o) => !['delivered', 'cancelled'].includes(o.status));
  const spent = myOrders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);
  const firstName = customer?.fullName.split(' ')[0] ?? 'there';
  const myReviews = reviews.filter((r) => customer && r.author.toLowerCase().startsWith(firstName.toLowerCase()));

  const quickActions = [
    { label: 'Track an order', icon: Truck, to: '/account/track-order' },
    { label: 'Saved plants', icon: Heart, to: '/account/wishlist' },
    { label: 'Manage addresses', icon: MapPin, to: '/account/addresses' },
    { label: 'Care guides', icon: BookOpen, to: '/plant-care-guides' },
    { label: 'Start a return', icon: RotateCcw, to: '/account/returns' },
    { label: 'Account settings', icon: Settings, to: '/account/settings' },
  ];

  return (
    <>
      <AccountSectionHead
        title={`Welcome back, ${firstName}.`}
        description="A quiet overview of your orders, saved plants and account."
        action={<span className="tag tag--sage">Grove member</span>}
      />
      <AccountDemoNote />

      <div className="account-stats">
        <div className="account-stat">
          <span className="account-stat__label">Open orders</span>
          <span className="account-stat__value">{openOrders.length}</span>
          <span className="account-stat__meta">of {myOrders.length} total</span>
        </div>
        <div className="account-stat">
          <span className="account-stat__label">Lifetime value</span>
          <span className="account-stat__value" style={{ fontSize: 'var(--text-lg)' }}>{formatPrice(spent)}</span>
          <span className="account-stat__meta">Demo orders only</span>
        </div>
        <div className="account-stat">
          <span className="account-stat__label">Saved plants</span>
          <span className="account-stat__value">{wishlistCount}</span>
          <span className="account-stat__meta">in this browser</span>
        </div>
        <div className="account-stat">
          <span className="account-stat__label">Your reviews</span>
          <span className="account-stat__value">{myReviews.length}</span>
          <span className="account-stat__meta">+ new review</span>
        </div>
      </div>

      <div className="account-grid-2">
        <section className="account-panel">
          <div className="account-panel__head">
            <h2>Recent orders</h2>
            <Link to="/account/orders" className="link-arrow" style={{ borderBottom: 0, padding: 0 }}>All orders <ArrowRight size={13} /></Link>
          </div>
          <div className="account-panel__body account-panel__body--flush">
            {myOrders.slice(0, 3).map((order) => (
              <Link to={`/account/orders/${order.id}`} className="order-row" key={order.id} style={{ gridTemplateColumns: '1fr auto' }}>
                <div>
                  <div className="order-row__ref">{order.reference}</div>
                  <div className="order-row__meta">{formatDate(order.createdAt)} · {order.items.length} items · {formatPrice(order.total)}</div>
                </div>
                <StatusBadge status={order.status} />
              </Link>
            ))}
            {myOrders.length === 0 && <p className="small muted" style={{ padding: 'var(--space-5)' }}>No orders yet.</p>}
          </div>
        </section>

        <section className="account-panel">
          <div className="account-panel__head"><h2>Quick actions</h2></div>
          <div className="account-panel__body">
            <div className="quick-actions">
              {quickActions.map((action) => (
                <Link to={action.to} className="quick-action" key={action.label}>
                  <action.icon size={18} strokeWidth={1.6} />
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="account-panel">
          <div className="account-panel__head"><h2>Recent activity</h2></div>
          <div className="account-panel__body stack gap-4">
            {myOrders.slice(0, 2).map((order) => (
              <div className="row gap-3" key={order.id}>
                <Package size={16} style={{ color: 'var(--botanical)', flex: 'none' }} />
                <div>
                  <div className="small">Order {order.reference} is {order.status.replace('-', ' ')}</div>
                  <div className="tiny muted">{formatDate(order.createdAt)}</div>
                </div>
              </div>
            ))}
            <div className="row gap-3">
              <Heart size={16} style={{ color: 'var(--botanical)', flex: 'none' }} />
              <div>
                <div className="small">{wishlistCount} plants saved to your wishlist</div>
                <div className="tiny muted">Stored in this browser</div>
              </div>
            </div>
            <div className="row gap-3">
              <Star size={16} style={{ color: 'var(--botanical)', flex: 'none' }} />
              <div>
                <div className="small">Care guides read: keep going</div>
                <div className="tiny muted">20 guides in the journal</div>
              </div>
            </div>
          </div>
        </section>

        <section className="account-panel">
          <div className="account-panel__head"><h2>Default address</h2><Link to="/account/addresses" className="tiny muted" style={{ textDecoration: 'underline' }}>Manage</Link></div>
          <div className="account-panel__body">
            <p className="small">{customer?.fullName}</p>
            <p className="small muted">F-7/2, Street 12, House 48<br />Islamabad, 44000<br />{customer?.phone}</p>
            <p className="tiny muted" style={{ marginTop: 'var(--space-3)' }}>Demo address · editable in Addresses</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default AccountOverview;
