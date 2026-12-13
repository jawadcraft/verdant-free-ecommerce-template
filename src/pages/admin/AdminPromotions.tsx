import { asset } from '../../utils/asset';
import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog, Modal } from '../../components/ui/Modal';
import { formatPrice, uid } from '../../utils/format';
import { toast } from '../../stores/useToastStore';
import type { Banner, Coupon, Discount } from '../../types';

/* ------------------------------- Coupons ------------------------------- */

const emptyCoupon: Coupon = { id: '', code: '', description: '', type: 'percent', value: 10, minSubtotal: 0, active: true };

export const AdminCoupons = () => {
  const { coupons, upsertCoupon, deleteCoupon, toggleCoupon } = useCatalogStore();
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [deleting, setDeleting] = useState<Coupon | null>(null);
  useSeo({ title: 'Coupons · Admin | VERDANT', description: 'Manage discount codes.' });

  return (
    <>
      <AdminPageHeader title="Coupons" description="Codes customers can apply at checkout." actions={<button className="btn btn--primary btn--sm" onClick={() => setEditing({ ...emptyCoupon })}><Plus size={14} /> New coupon</button>} />
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Code</th><th>Description</th><th>Value</th><th>Min. order</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td><span className="small" style={{ letterSpacing: '.06em' }}>{c.code}</span></td>
                  <td className="small muted">{c.description}</td>
                  <td className="small">{c.type === 'percent' ? `${c.value}%` : formatPrice(c.value)}</td>
                  <td className="small muted">{c.minSubtotal ? formatPrice(c.minSubtotal) : 'None'}</td>
                  <td><button className={`badge ${c.active ? 'badge--success' : 'badge--muted'}`} onClick={() => toggleCoupon(c.id)}>{c.active ? 'Active' : 'Inactive'}</button></td>
                  <td>
                    <div className="table__actions">
                      <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setEditing({ ...c })} aria-label={`Edit ${c.code}`}><Pencil size={15} /></button>
                      <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(c)} aria-label={`Delete ${c.code}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit coupon' : 'New coupon'}>
        {editing && (
          <form
            className="stack gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!editing.code.trim()) return toast('Add a code', undefined, 'error');
              upsertCoupon({ ...editing, id: editing.id || uid('cp'), code: editing.code.trim().toUpperCase() });
              toast('Coupon saved', editing.code);
              setEditing(null);
            }}
          >
            <div className="form-grid">
              <div className="field"><label className="field__label" htmlFor="cp-code">Code</label><input id="cp-code" className="input" value={editing.code} onChange={(e) => setEditing({ ...editing, code: e.target.value })} required /></div>
              <div className="field"><label className="field__label" htmlFor="cp-type">Type</label><select id="cp-type" className="select" value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value as Coupon['type'] })}><option value="percent">Percent</option><option value="fixed">Fixed (PKR)</option></select></div>
              <div className="field span-2"><label className="field__label" htmlFor="cp-desc">Description</label><input id="cp-desc" className="input" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></div>
              <div className="field"><label className="field__label" htmlFor="cp-value">Value</label><input id="cp-value" className="input" type="number" value={editing.value} onChange={(e) => setEditing({ ...editing, value: Number(e.target.value) })} /></div>
              <div className="field"><label className="field__label" htmlFor="cp-min">Minimum order</label><input id="cp-min" className="input" type="number" value={editing.minSubtotal} onChange={(e) => setEditing({ ...editing, minSubtotal: Number(e.target.value) })} /></div>
              <div className="field"><label className="field__label" htmlFor="cp-expiry">Expires (optional)</label><input id="cp-expiry" className="input" type="date" value={editing.expiresAt ?? ''} onChange={(e) => setEditing({ ...editing, expiresAt: e.target.value })} /></div>
              <label className="check" style={{ alignSelf: 'end' }}><input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
            </div>
            <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn--primary" type="submit">Save coupon</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog open={Boolean(deleting)} title="Delete coupon?" message={deleting ? `${deleting.code} will stop working at checkout.` : ''} confirmLabel="Delete" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) { deleteCoupon(deleting.id); toast('Coupon deleted', deleting.code, 'info'); } }} />
    </>
  );
};

/* ------------------------------- Discounts ------------------------------ */

const emptyDiscount: Discount = { id: '', name: '', scope: 'All products', type: 'percent', value: 10, active: true };

export const AdminDiscounts = () => {
  const { discounts, upsertDiscount, deleteDiscount } = useCatalogStore();
  const [editing, setEditing] = useState<Discount | null>(null);
  const [deleting, setDeleting] = useState<Discount | null>(null);
  useSeo({ title: 'Discounts · Admin | VERDANT', description: 'Manage automatic discounts.' });

  return (
    <>
      <AdminPageHeader title="Discounts" description="Automatic price reductions by scope." actions={<button className="btn btn--primary btn--sm" onClick={() => setEditing({ ...emptyDiscount })}><Plus size={14} /> New discount</button>} />
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Name</th><th>Scope</th><th>Value</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {discounts.map((d) => (
                <tr key={d.id}>
                  <td className="small">{d.name}</td>
                  <td className="small muted">{d.scope}</td>
                  <td className="small">{d.type === 'percent' ? `${d.value}%` : formatPrice(d.value)}</td>
                  <td><span className={`badge ${d.active ? 'badge--success' : 'badge--muted'}`}>{d.active ? 'Active' : 'Paused'}</span></td>
                  <td>
                    <div className="table__actions">
                      <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setEditing({ ...d })} aria-label={`Edit ${d.name}`}><Pencil size={15} /></button>
                      <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(d)} aria-label={`Delete ${d.name}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit discount' : 'New discount'}>
        {editing && (
          <form className="stack gap-4" onSubmit={(e) => { e.preventDefault(); if (!editing.name.trim()) return toast('Add a name', undefined, 'error'); upsertDiscount({ ...editing, id: editing.id || uid('disc') }); toast('Discount saved', editing.name); setEditing(null); }}>
            <div className="form-grid">
              <div className="field span-2"><label className="field__label" htmlFor="disc-name">Name</label><input id="disc-name" className="input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div className="field span-2"><label className="field__label" htmlFor="disc-scope">Scope</label><input id="disc-scope" className="input" value={editing.scope} onChange={(e) => setEditing({ ...editing, scope: e.target.value })} /></div>
              <div className="field"><label className="field__label" htmlFor="disc-type">Type</label><select id="disc-type" className="select" value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value as Discount['type'] })}><option value="percent">Percent</option><option value="fixed">Fixed (PKR)</option></select></div>
              <div className="field"><label className="field__label" htmlFor="disc-value">Value</label><input id="disc-value" className="input" type="number" value={editing.value} onChange={(e) => setEditing({ ...editing, value: Number(e.target.value) })} /></div>
              <label className="check"><input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
            </div>
            <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn--primary" type="submit">Save discount</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog open={Boolean(deleting)} title="Delete discount?" message={deleting?.name ?? ''} confirmLabel="Delete" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) { deleteDiscount(deleting.id); toast('Discount deleted', deleting.name, 'info'); } }} />
    </>
  );
};

/* -------------------------------- Banners ------------------------------- */

const emptyBanner: Banner = { id: '', title: '', subtitle: '', ctaLabel: 'Shop now', ctaHref: '/shop', image: '', placement: 'homepage', active: true };

export const AdminBanners = () => {
  const { banners, upsertBanner, deleteBanner } = useCatalogStore();
  const [editing, setEditing] = useState<Banner | null>(null);
  const [deleting, setDeleting] = useState<Banner | null>(null);
  useSeo({ title: 'Banners · Admin | VERDANT', description: 'Manage campaign banners.' });

  return (
    <>
      <AdminPageHeader title="Banners" description="Announcement and campaign imagery." actions={<button className="btn btn--primary btn--sm" onClick={() => setEditing({ ...emptyBanner })}><Plus size={14} /> New banner</button>} />
      <div className="collection-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {banners.map((b) => (
          <div className="panel" key={b.id} style={{ padding: 0, overflow: 'hidden' }}>
            <img src={asset(b.image)} alt="" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', background: 'var(--image-bg)' }} />
            <div style={{ padding: 'var(--space-4)' }} className="stack gap-2">
              <div className="row between gap-2">
                <span className="tiny muted uppercase">{b.placement}</span>
                <span className={`badge ${b.active ? 'badge--success' : 'badge--muted'}`}>{b.active ? 'Active' : 'Hidden'}</span>
              </div>
              <div className="serif" style={{ fontSize: 'var(--text-lg)' }}>{b.title}</div>
              <div className="tiny muted">{b.subtitle}</div>
              <div className="row gap-2" style={{ marginTop: 'var(--space-2)' }}>
                <button className="btn btn--ghost btn--sm" onClick={() => setEditing({ ...b })}><Pencil size={13} /> Edit</button>
                <button className="btn btn--ghost btn--sm" style={{ color: 'var(--danger)' }} onClick={() => setDeleting(b)}><Trash2 size={13} /> Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit banner' : 'New banner'}>
        {editing && (
          <form className="stack gap-4" onSubmit={(e) => { e.preventDefault(); upsertBanner({ ...editing, id: editing.id || uid('ban') }); toast('Banner saved', editing.title); setEditing(null); }}>
            <div className="form-grid">
              <div className="field span-2"><label className="field__label" htmlFor="ban-title">Title</label><input id="ban-title" className="input" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
              <div className="field span-2"><label className="field__label" htmlFor="ban-sub">Subtitle</label><input id="ban-sub" className="input" value={editing.subtitle} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} /></div>
              <div className="field"><label className="field__label" htmlFor="ban-cta">CTA label</label><input id="ban-cta" className="input" value={editing.ctaLabel} onChange={(e) => setEditing({ ...editing, ctaLabel: e.target.value })} /></div>
              <div className="field"><label className="field__label" htmlFor="ban-href">CTA link</label><input id="ban-href" className="input" value={editing.ctaHref} onChange={(e) => setEditing({ ...editing, ctaHref: e.target.value })} /></div>
              <div className="field span-2"><label className="field__label" htmlFor="ban-image">Image URL</label><input id="ban-image" className="input" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} /></div>
              <div className="field"><label className="field__label" htmlFor="ban-placement">Placement</label><select id="ban-placement" className="select" value={editing.placement} onChange={(e) => setEditing({ ...editing, placement: e.target.value as Banner['placement'] })}><option value="homepage">Homepage</option><option value="announcement">Announcement</option><option value="category">Category</option></select></div>
              <label className="check" style={{ alignSelf: 'end' }}><input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
            </div>
            <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn--primary" type="submit">Save banner</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog open={Boolean(deleting)} title="Delete banner?" message={deleting?.title ?? ''} confirmLabel="Delete" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) { deleteBanner(deleting.id); toast('Banner deleted', deleting.title, 'info'); } }} />
    </>
  );
};
