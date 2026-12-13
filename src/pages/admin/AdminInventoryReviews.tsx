import { asset } from '../../utils/asset';
import { useState } from 'react';
import { Check, Minus, Plus, Search, Star, Trash2, X } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useReviewStore } from '../../stores/useReviewStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog } from '../../components/ui/Modal';
import { Select } from '../../components/ui/FormField';
import { StatusBadge } from '../../components/ui/Display';
import { formatDate } from '../../utils/format';
import { toast } from '../../stores/useToastStore';
import { categoryBySlug } from '../../data/categories';

const StockEditor = ({ id, stock }: { id: string; stock: number }) => {
  const updateProduct = useCatalogStore((s) => s.updateProduct);
  const [value, setValue] = useState(String(stock));
  const commit = () => {
    const next = Math.max(0, Number(value) || 0);
    updateProduct(id, { stock: next });
    setValue(String(next));
    toast('Stock updated', `Now ${next} units`, 'info');
  };
  return (
    <div className="row gap-2">
      <input
        className="input"
        style={{ width: 80, minHeight: 34, padding: '4px 8px' }}
        inputMode="numeric"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
        aria-label="Stock quantity"
      />
    </div>
  );
};

export const AdminInventory = () => {
  const { products, adjustStock } = useCatalogStore();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('all');

  useSeo({ title: 'Inventory · Admin | VERDANT', description: 'Manage stock levels.' });

  const filtered = products
    .filter((p) => `${p.name} ${p.sku}`.toLowerCase().includes(query.toLowerCase()))
    .filter((p) => (level === 'all' ? true : level === 'low' ? p.stock > 0 && p.stock <= 6 : p.stock === 0));

  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const low = products.filter((p) => p.stock > 0 && p.stock <= 6).length;
  const out = products.filter((p) => p.stock === 0).length;

  return (
    <>
      <AdminPageHeader title="Inventory" description="Stock levels for the local catalog." />
      <div className="admin-stats" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="stat-card"><span className="stat-card__label">Total units</span><span className="stat-card__value">{totalUnits}</span><span className="stat-card__delta">across {products.length} products</span></div>
        <div className="stat-card"><span className="stat-card__label">Low stock</span><span className="stat-card__value">{low}</span><span className="stat-card__delta">6 units or fewer</span></div>
        <div className="stat-card"><span className="stat-card__label">Out of stock</span><span className="stat-card__value">{out}</span><span className="stat-card__delta">needs restock or hide</span></div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={15} />
          <input className="input" placeholder="Search product or SKU…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search inventory" />
        </div>
        <Select value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Stock level filter" style={{ width: 'auto' }}>
          <option value="all">All stock levels</option>
          <option value="low">Low stock</option>
          <option value="out">Out of stock</option>
        </Select>
      </div>

      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Product</th><th>Department</th><th>SKU</th><th>Quick adjust</th><th>Stock</th></tr></thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="table__product">
                      <img className="table__thumb" src={asset(p.images[0]?.src)} alt="" />
                      <div><div className="small">{p.name}</div><div className="tiny muted">{p.productType}</div></div>
                    </div>
                  </td>
                  <td className="small muted">{categoryBySlug(p.category)?.shortName}</td>
                  <td className="small muted">{p.sku}</td>
                  <td>
                    <div className="row gap-2">
                      <button className="icon-btn icon-btn--bordered" style={{ width: 32, height: 32 }} onClick={() => adjustStock(p.id, -1)} aria-label={`Decrease stock of ${p.name}`}><Minus size={13} /></button>
                      <button className="icon-btn icon-btn--bordered" style={{ width: 32, height: 32 }} onClick={() => adjustStock(p.id, 1)} aria-label={`Increase stock of ${p.name}`}><Plus size={13} /></button>
                    </div>
                  </td>
                  <td>
                    <div className="row gap-2">
                      <StockEditor key={`${p.id}-${p.stock}`} id={p.id} stock={p.stock} />
                      <span className={`badge ${p.stock === 0 ? 'badge--danger' : p.stock <= 6 ? 'badge--warning' : 'badge--success'}`}>
                        {p.stock === 0 ? 'Out' : p.stock <= 6 ? 'Low' : 'OK'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export const AdminReviews = () => {
  const { reviews, setStatus, remove } = useReviewStore();
  const products = useCatalogStore((s) => s.products);
  const [tab, setTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [deleting, setDeleting] = useState<string | null>(null);

  useSeo({ title: 'Reviews · Admin | VERDANT', description: 'Moderate product reviews.' });

  const filtered = tab === 'all' ? reviews : reviews.filter((r) => r.status === tab);
  const pending = reviews.filter((r) => r.status === 'pending').length;

  return (
    <>
      <AdminPageHeader title="Reviews" description={`${reviews.length} reviews · ${pending} awaiting moderation`} />
      <div className="tabs" role="tablist" aria-label="Filter reviews">
        {(['all', 'pending', 'approved', 'rejected'] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className="tab" onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Review</th><th>Product</th><th>Rating</th><th>Date</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td style={{ maxWidth: 340 }}>
                    <div className="small">{r.title}</div>
                    <div className="tiny muted" style={{ overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{r.body}</div>
                    <div className="tiny muted">by {r.author}</div>
                  </td>
                  <td className="small muted">{products.find((p) => p.id === r.productId)?.name ?? 'Deleted product'}</td>
                  <td>
                    <span className="row gap-1" style={{ color: 'var(--clay)' }}>
                      {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </span>
                  </td>
                  <td className="small muted">{formatDate(r.createdAt)}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>
                    <div className="table__actions">
                      {r.status !== 'approved' && (
                        <button className="icon-btn" style={{ width: 32, height: 32, color: 'var(--success)' }} onClick={() => { setStatus(r.id, 'approved'); toast('Review approved', r.title); }} aria-label="Approve review"><Check size={15} /></button>
                      )}
                      {r.status !== 'rejected' && (
                        <button className="icon-btn" style={{ width: 32, height: 32, color: 'var(--warning)' }} onClick={() => { setStatus(r.id, 'rejected'); toast('Review rejected', r.title, 'info'); }} aria-label="Reject review"><X size={15} /></button>
                      )}
                      <button className="icon-btn" style={{ width: 32, height: 32, color: 'var(--danger)' }} onClick={() => setDeleting(r.id)} aria-label="Delete review"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6}><p className="small muted" style={{ padding: 'var(--space-6)' }}>No reviews in this state.</p></td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete review?"
        message="The review will be permanently removed from this browser."
        confirmLabel="Delete"
        onClose={() => setDeleting(null)}
        onConfirm={() => { if (deleting) { remove(deleting); toast('Review deleted', undefined, 'info'); } }}
      />
    </>
  );
};
