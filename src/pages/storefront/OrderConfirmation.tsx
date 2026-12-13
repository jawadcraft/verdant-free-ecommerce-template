import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Package, Truck } from 'lucide-react';
import { useOrderStore } from '../../stores/useOrderStore';
import { useSeo } from '../../hooks/useSeo';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/ui/Display';

const OrderConfirmation = () => {
  const { id } = useParams();
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id));

  useSeo({
    title: 'Order Confirmed | VERDANT',
    description: 'Your VERDANT demo order has been placed.',
    canonicalPath: `/order-confirmation/${id ?? ''}`,
  });

  if (!order) return <Navigate to="/404" replace />;

  return (
    <div className="container">
      <div className="confirmation">
        <span className="confirmation__mark"><Check size={30} /></span>
        <span className="index-mark">Thank you · Demo order</span>
        <h1 className="display-md">It is on its way,<br />eventually.</h1>
        <p className="muted" style={{ maxWidth: '52ch' }}>
          Your order has been recorded locally. No payment was taken and nothing will be dispatched. You can follow it
          through the customer dashboard or manage it in the admin console.
        </p>
        <span className="confirmation__ref">Order reference · {order.reference}</span>

        <div className="confirmation__card">
          {order.items.map((item) => (
            <div className="confirmation__row" key={item.productId}>
              <span>{item.name} × {item.quantity}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="confirmation__row"><span>Delivery</span><span>{order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)}</span></div>
          {order.discount > 0 && <div className="confirmation__row"><span>Discount</span><span>− {formatPrice(order.discount)}</span></div>}
          <div className="confirmation__row"><strong>Total</strong><strong>{formatPrice(order.total)}</strong></div>
          <div className="confirmation__row"><span>Placed</span><span>{formatDate(order.createdAt)}</span></div>
          <div className="confirmation__row"><span>Status</span><StatusBadge status={order.status} /></div>
          <div className="confirmation__row">
            <span className="row gap-2"><MapPin size={14} /> Deliver to</span>
            <span style={{ textAlign: 'right' }}>{order.address.fullName}<br />{order.address.street}, {order.address.area}<br />{order.address.city}</span>
          </div>
          <div className="confirmation__row"><span className="row gap-2"><Truck size={14} /> Method</span><span>{order.shippingMethodLabel}</span></div>
          <div className="confirmation__row"><span className="row gap-2"><Package size={14} /> Payment</span><span>{order.paymentMethodLabel}</span></div>
        </div>

        <div className="row gap-3 wrap" style={{ justifyContent: 'center' }}>
          <Link to={`/account/orders/${order.id}`} className="btn btn--primary">View in your account <ArrowRight size={15} /></Link>
          <Link to="/shop" className="btn btn--outline">Continue shopping</Link>
        </div>
        <p className="tiny muted">Demo only: a production store would send an email confirmation and a real tracking number.</p>
      </div>
    </div>
  );
};

export default OrderConfirmation;
