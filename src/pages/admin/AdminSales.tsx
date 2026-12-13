import { asset } from '../../utils/asset';
import { useMemo, useState } from 'react';
import { Eye, Search, Truck, XCircle } from 'lucide-react';
import { useOrderStore } from '../../stores/useOrderStore';
import { useCustomerStore } from '../../stores/useCustomerStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog, Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/Display';
import { Select } from '../../components/ui/FormField';
import { formatDate, formatDateTime, formatPrice, initials } from '../../utils/format';
import { toast } from '../../stores/useToastStore';
import type { Order, OrderStatus } from '../../types';

const statusOptions: OrderStatus[] = ['placed', 'processing', 'packed', 'dispatched', 'delivered', 'cancelled', 'return-requested'];

export const AdminOrders = () => {
  const { orders, updateStatus, advanceOrder, cancelOrder } = useOrderStore();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [active, setActive] = useState<Order | null>(null);
  const [cancelling, setCancelling] = useState<Order | null>(null);

  useSeo({ title: 'Orders · Admin | VERDANT', description: 'Manage local demo orders.' });

  const filtered = useMemo(
    () =>
      orders
        .filter((o) => (status === 'all' ? true : o.status === status))
        .filter((o) => `${o.reference} ${o.customerName} ${o.email} ${o.address.city}`.toLowerCase().includes(query.toLowerCase())),
    [orders, status, query],
  );

  const detail = active ? orders.find((o) => o.id === active.id) ?? active : null;

  return (
    <>
      <AdminPageHeader title="Orders" description={`${orders.length} demo orders in this browser`} />

      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={15} />
          <input className="input" placeholder="Search reference, customer, city…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search orders" />
        </div>
        <div className="admin-toolbar__filters">
          <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by order status">
            <option value="all">All statuses</option>
            {statusOptions.map((s) => <option key={s} value={s}>{s.replace('-', ' ')}</option>)}
          </Select>
        </div>
      </div>

      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id}>
                  <td><span className="small">{o.reference}</span><br /><span className="tiny muted">{o.items.length} items · {o.paymentMethodLabel}</span></td>
                  <td><span className="small">{o.customerName}</span><br /><span className="tiny muted">{o.address.city}</span></td>
                  <td className="small muted">{formatDate(o.createdAt)}</td>
                  <td className="small">{formatPrice(o.total)}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td>
                    <div className="table__actions">
                      <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setActive(o)} aria-label={`View ${o.reference}`}><Eye size={15} /></button>
                      {!['delivered', 'cancelled'].includes(o.status) && (
                        <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => { advanceOrder(o.id); toast('Order advanced', o.reference, 'info'); }} aria-label={`Advance ${o.reference}`}><Truck size={15} /></button>
                      )}
                      {!['cancelled', 'delivered'].includes(o.status) && (
                        <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setCancelling(o)} aria-label={`Cancel ${o.reference}`}><XCircle size={15} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6}><p className="small muted" style={{ padding: 'var(--space-6)' }}>No orders match those filters.</p></td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(detail)} onClose={() => setActive(null)} title={detail?.reference} wide>
        {detail && (
          <div className="stack gap-5">
            <div className="row between wrap gap-3">
              <div>
                <div className="small">{detail.customerName} · {detail.phone}</div>
                <div className="tiny muted">{detail.email} · {formatDateTime(detail.createdAt)}</div>
              </div>
              <StatusBadge status={detail.status} />
            </div>

            <div className="stack gap-2">
              {detail.items.map((item) => (
                <div className="row between gap-3" key={item.productId} style={{ fontSize: 'var(--text-sm)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--line)' }}>
                  <span className="row gap-3"><img src={asset(item.image)} alt="" className="table__thumb" style={{ width: 34, height: 40 }} /> {item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="summary-rows">
              <div className="summary-row"><span>Subtotal</span><span>{formatPrice(detail.subtotal)}</span></div>
              {detail.discount > 0 && <div className="summary-row"><span>Discount {detail.couponCode ? `(${detail.couponCode})` : ''}</span><span>− {formatPrice(detail.discount)}</span></div>}
              <div className="summary-row"><span>Shipping · {detail.shippingMethodLabel}</span><span>{detail.shipping === 0 ? 'Free' : formatPrice(detail.shipping)}</span></div>
              <div className="summary-row summary-row--total"><span>Total</span><span>{formatPrice(detail.total)}</span></div>
            </div>

            <div className="admin-grid-2">
              <div>
                <span className="field__label">Delivery address</span>
                <p className="small muted" style={{ marginTop: 4 }}>
                  {detail.address.fullName}<br />{detail.address.street}, {detail.address.area}<br />{detail.address.city} {detail.address.postalCode ?? ''}<br />{detail.phone}
                </p>
              </div>
              <div>
                <span className="field__label">Timeline</span>
                <div className="timeline" style={{ marginTop: 'var(--space-2)' }}>
                  {detail.timeline.map((t) => (
                    <div className={`timeline__item${t.done ? ' timeline__item--done' : ''}`} key={t.label} style={{ paddingBottom: 'var(--space-3)' }}>
                      <span className="timeline__dot" />
                      <div><div className="timeline__label">{t.label}</div><div className="timeline__date">{t.at ? formatDateTime(t.at) : 'Pending'}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="order-status">Update status</label>
              <select
                id="order-status"
                className="select"
                value={detail.status}
                onChange={(e) => { updateStatus(detail.id, e.target.value as OrderStatus); toast('Status updated', detail.reference, 'info'); }}
              >
                {statusOptions.map((s) => <option key={s} value={s}>{s.replace('-', ' ')}</option>)}
              </select>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(cancelling)}
        title="Cancel order?"
        message={cancelling ? `${cancelling.reference} will be marked cancelled. This is a local demo change.` : ''}
        confirmLabel="Cancel order"
        onClose={() => setCancelling(null)}
        onConfirm={() => {
          if (cancelling) {
            cancelOrder(cancelling.id);
            toast('Order cancelled', cancelling.reference, 'info');
          }
        }}
      />
    </>
  );
};

export const AdminCustomers = () => {
  const { customers, blockedIds, toggleBlocked, remove } = useCustomerStore();
  const [query, setQuery] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  useSeo({ title: 'Customers · Admin | VERDANT', description: 'Customer directory for the demo store.' });

  const filtered = customers.filter((c) => `${c.fullName} ${c.email} ${c.phone}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <AdminPageHeader title="Customers" description={`${customers.length} demo customers · ${blockedIds.length} blocked`} />
      <div className="admin-stats" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="stat-card"><span className="stat-card__label">Total customers</span><span className="stat-card__value">{customers.length}</span></div>
        <div className="stat-card"><span className="stat-card__label">Repeat buyers</span><span className="stat-card__value">{customers.filter((c) => c.ordersCount > 1).length}</span></div>
        <div className="stat-card"><span className="stat-card__label">Lifetime value (demo)</span><span className="stat-card__value" style={{ fontSize: 'var(--text-lg)' }}>{formatPrice(customers.reduce((s, c) => s + c.totalSpent, 0))}</span></div>
      </div>
      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={15} />
          <input className="input" placeholder="Search name, email, phone…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search customers" />
        </div>
      </div>
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Customer</th><th>Phone</th><th>Joined</th><th>Orders</th><th>Spent</th><th>Tier</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {filtered.map((c) => {
                const blocked = blockedIds.includes(c.id);
                return (
                  <tr key={c.id} style={{ opacity: blocked ? 0.55 : 1 }}>
                    <td>
                      <div className="table__product">
                        <span className="quote__avatar" aria-hidden="true">{initials(c.fullName)}</span>
                        <div><div className="small">{c.fullName} {blocked && <span className="badge badge--danger">Blocked</span>}</div><div className="tiny muted">{c.email}</div></div>
                      </div>
                    </td>
                    <td className="small muted">{c.phone}</td>
                    <td className="small muted">{formatDate(c.joinedAt)}</td>
                    <td className="small">{c.ordersCount}</td>
                    <td className="small">{formatPrice(c.totalSpent)}</td>
                    <td><span className="tag">{c.tier}</span></td>
                    <td>
                      <div className="table__actions">
                        <button className="btn btn--ghost btn--sm" onClick={() => { toggleBlocked(c.id); toast(blocked ? 'Customer unblocked' : 'Customer blocked', c.fullName, 'info'); }}>
                          {blocked ? 'Unblock' : 'Block'}
                        </button>
                        <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(c.id)} aria-label={`Delete ${c.fullName}`}><XCircle size={15} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Remove customer?"
        message="This removes the demo profile from the local directory. Orders are kept for records."
        confirmLabel="Remove"
        onClose={() => setDeleting(null)}
        onConfirm={() => { if (deleting) { remove(deleting); toast('Customer removed', undefined, 'info'); } }}
      />
    </>
  );
};
