import { asset } from '../../utils/asset';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Megaphone, Pencil, Plus, Send, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog, Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/Display';
import { slugify, uid } from '../../utils/format';
import { toast } from '../../stores/useToastStore';
import type { GuideSection, PlantCareGuide } from '../../types';

const topics: PlantCareGuide['topic'][] = ['Beginner', 'Watering', 'Light', 'Soil', 'Seasonal', 'Pests', 'Species', 'Space'];

const emptyGuide: PlantCareGuide = {
  id: '',
  slug: '',
  title: '',
  excerpt: '',
  topic: 'Beginner',
  readMinutes: 5,
  image: '/images/guides/species.webp',
  intro: '',
  sections: [{ heading: '', body: [''] }],
  relatedSpecies: [],
  relatedProductSlugs: [],
  seoTitle: '',
  seoDescription: '',
  status: 'draft',
};

export const AdminGuides = () => {
  const { guides, upsertGuide, deleteGuide } = useCatalogStore();
  const [editing, setEditing] = useState<PlantCareGuide | null>(null);
  const [deleting, setDeleting] = useState<PlantCareGuide | null>(null);

  useSeo({ title: 'Care Guides · Admin | VERDANT', description: 'Manage the care guide library.' });

  const updateSection = (index: number, patch: Partial<GuideSection>) => {
    if (!editing) return;
    const sections = editing.sections.map((s, i) => (i === index ? { ...s, ...patch } : s));
    setEditing({ ...editing, sections });
  };

  return (
    <>
      <AdminPageHeader
        title="Plant care guides"
        description={`${guides.length} guides · ${guides.filter((g) => g.status === 'published').length} published`}
        actions={<button className="btn btn--primary btn--sm" onClick={() => setEditing({ ...emptyGuide, sections: [{ heading: '', body: [''] }] })}><Plus size={14} /> New guide</button>}
      />
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Guide</th><th>Topic</th><th>Read</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {guides.map((g) => (
                <tr key={g.id}>
                  <td>
                    <div className="table__product">
                      <img className="table__thumb" src={asset(g.image)} alt="" />
                      <div><div className="small">{g.title}</div><div className="tiny muted">/{g.slug}</div></div>
                    </div>
                  </td>
                  <td className="small muted">{g.topic}</td>
                  <td className="small muted">{g.readMinutes} min</td>
                  <td><StatusBadge status={g.status} /></td>
                  <td>
                    <div className="table__actions">
                      <Link to={`/plant-care-guides/${g.slug}`} className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`Preview ${g.title}`}><ArrowUpRight size={15} /></Link>
                      <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setEditing({ ...g, sections: g.sections.map((s) => ({ ...s, body: [...s.body] })) })} aria-label={`Edit ${g.title}`}><Pencil size={15} /></button>
                      <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(g)} aria-label={`Delete ${g.title}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit guide' : 'New guide'} wide>
        {editing && (
          <form
            className="stack gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!editing.title.trim()) return toast('Add a title', undefined, 'error');
              const slug = editing.slug || slugify(editing.title);
              upsertGuide(
                {
                  ...editing,
                  slug,
                  id: editing.id || uid('g'),
                  seoTitle: editing.seoTitle || `${editing.title} | VERDANT`,
                  seoDescription: editing.seoDescription || editing.excerpt,
                  sections: editing.sections.filter((s) => s.heading.trim() || s.body.join('').trim()),
                },
                editing.slug || undefined,
              );
              toast('Guide saved', editing.title);
              setEditing(null);
            }}
          >
            <div className="form-grid">
              <div className="field span-2"><label className="field__label" htmlFor="g-title">Title</label><input id="g-title" className="input" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
              <div className="field"><label className="field__label" htmlFor="g-topic">Topic</label><select id="g-topic" className="select" value={editing.topic} onChange={(e) => setEditing({ ...editing, topic: e.target.value as PlantCareGuide['topic'] })}>{topics.map((t) => <option key={t}>{t}</option>)}</select></div>
              <div className="field"><label className="field__label" htmlFor="g-read">Read minutes</label><input id="g-read" className="input" type="number" value={editing.readMinutes} onChange={(e) => setEditing({ ...editing, readMinutes: Number(e.target.value) })} /></div>
              <div className="field"><label className="field__label" htmlFor="g-status">Status</label><select id="g-status" className="select" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as PlantCareGuide['status'] })}><option value="published">Published</option><option value="draft">Draft</option></select></div>
              <div className="field"><label className="field__label" htmlFor="g-image">Image URL</label><input id="g-image" className="input" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} /></div>
              <div className="field span-2"><label className="field__label" htmlFor="g-excerpt">Excerpt</label><input id="g-excerpt" className="input" value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} /></div>
              <div className="field span-2"><label className="field__label" htmlFor="g-intro">Introduction</label><textarea id="g-intro" className="textarea" rows={3} value={editing.intro} onChange={(e) => setEditing({ ...editing, intro: e.target.value })} /></div>
            </div>

            <div className="stack gap-3">
              <div className="row between">
                <span className="field__label">Sections</span>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setEditing({ ...editing, sections: [...editing.sections, { heading: '', body: [''] }] })}><Plus size={13} /> Add section</button>
              </div>
              {editing.sections.map((section, i) => (
                <div key={i} className="panel" style={{ padding: 'var(--space-4)', background: 'var(--bg-elevated)' }}>
                  <div className="row between gap-2" style={{ marginBottom: 'var(--space-2)' }}>
                    <span className="index-mark">Section {String(i + 1).padStart(2, '0')}</span>
                    <button type="button" className="tiny muted" onClick={() => setEditing({ ...editing, sections: editing.sections.filter((_, idx) => idx !== i) })}>Remove</button>
                  </div>
                  <div className="stack gap-2">
                    <input className="input" placeholder="Heading" value={section.heading} onChange={(e) => updateSection(i, { heading: e.target.value })} aria-label="Section heading" />
                    <textarea className="textarea" rows={3} placeholder="Body paragraphs (blank line between)" value={section.body.join('\n\n')} onChange={(e) => updateSection(i, { body: e.target.value.split(/\n\s*\n/) })} aria-label="Section body" />
                  </div>
                </div>
              ))}
            </div>

            <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn--primary" type="submit">Save guide</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog open={Boolean(deleting)} title="Delete guide?" message={deleting?.title ?? ''} confirmLabel="Delete guide" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) { deleteGuide(deleting.slug); toast('Guide deleted', deleting.title, 'info'); } }} />
    </>
  );
};

/* ------------------------------- Marketing ------------------------------ */

interface Campaign {
  id: string;
  name: string;
  channel: 'Newsletter' | 'Social' | 'Site banner';
  status: 'draft' | 'scheduled' | 'sent';
  createdAt: string;
}

const sampleCampaigns: Campaign[] = [
  { id: 'camp-1', name: 'Winter care edit', channel: 'Newsletter', status: 'draft', createdAt: '2026-12-08' },
  { id: 'camp-2', name: 'New planters in stock', channel: 'Social', status: 'scheduled', createdAt: '2026-12-10' },
];

const useCampaigns = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    try {
      const raw = window.localStorage.getItem('verdant:campaigns');
      return raw ? (JSON.parse(raw) as Campaign[]) : sampleCampaigns;
    } catch {
      return sampleCampaigns;
    }
  });
  useEffect(() => {
    window.localStorage.setItem('verdant:campaigns', JSON.stringify(campaigns));
  }, [campaigns]);
  return [campaigns, setCampaigns] as const;
};

export const AdminMarketing = () => {
  const { settings, updateSettings, coupons, banners, guides, collections } = useCatalogStore();
  const [announcement, setAnnouncement] = useState(settings.announcement);
  const [campaigns, setCampaigns] = useCampaigns();
  const [name, setName] = useState('');
  const [channel, setChannel] = useState<Campaign['channel']>('Newsletter');
  const [deleting, setDeleting] = useState<string | null>(null);

  useSeo({ title: 'Marketing · Admin | VERDANT', description: 'Announcements and campaign drafts.' });

  return (
    <>
      <AdminPageHeader title="Marketing" description="Announcement, campaigns and content shortcuts." />

      <div className="admin-grid-2">
        <div className="chart-box stack gap-4">
          <div className="chart-box__head" style={{ marginBottom: 0 }}><h2 className="chart-box__title">Store announcement</h2><span className="chart-box__meta">Shown in the header bar</span></div>
          <div className="field">
            <label className="field__label" htmlFor="mkt-announcement">Announcement text</label>
            <input id="mkt-announcement" className="input" value={announcement} onChange={(e) => setAnnouncement(e.target.value)} />
          </div>
          <div className="row gap-2">
            <button className="btn btn--primary btn--sm" onClick={() => { updateSettings({ announcement }); toast('Announcement updated'); }}>Save announcement</button>
            <button className="btn btn--ghost btn--sm" onClick={() => setAnnouncement(settings.announcement)}>Reset</button>
          </div>
          <p className="tiny muted">This is a real persisted setting: the storefront header updates immediately.</p>
        </div>

        <div className="chart-box stack gap-3">
          <div className="chart-box__head" style={{ marginBottom: 0 }}><h2 className="chart-box__title">Content shortcuts</h2></div>
          {[
            { label: 'Coupons', count: coupons.length, to: '/admin/coupons', icon: Megaphone },
            { label: 'Banners', count: banners.length, to: '/admin/banners', icon: Megaphone },
            { label: 'Care guides', count: guides.length, to: '/admin/plant-care-guides', icon: Mail },
            { label: 'Collections', count: collections.length, to: '/admin/collections', icon: Megaphone },
          ].map((item) => (
            <Link key={item.label} to={item.to} className="row between gap-3" style={{ paddingBlock: 'var(--space-3)', borderBottom: '1px solid var(--line)' }}>
              <span className="row gap-3"><item.icon size={15} className="muted" /> {item.label}</span>
              <span className="row gap-2 tiny muted">{item.count} <ArrowUpRight size={13} /></span>
            </Link>
          ))}
        </div>
      </div>

      <div className="chart-box">
        <div className="chart-box__head">
          <h2 className="chart-box__title">Campaign drafts</h2>
          <span className="chart-box__meta">Stored locally · no sending integration</span>
        </div>
        <form
          className="row gap-2 wrap"
          style={{ marginBottom: 'var(--space-4)' }}
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            setCampaigns([{ id: uid('camp'), name: name.trim(), channel, status: 'draft', createdAt: new Date().toISOString().slice(0, 10) }, ...campaigns]);
            setName('');
            toast('Campaign draft added', name.trim());
          }}
        >
          <input className="input" style={{ flex: 1, minWidth: 200 }} placeholder="Campaign name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Campaign name" />
          <select className="select" style={{ width: 'auto' }} value={channel} onChange={(e) => setChannel(e.target.value as Campaign['channel'])} aria-label="Channel">
            <option>Newsletter</option><option>Social</option><option>Site banner</option>
          </select>
          <button className="btn btn--outline btn--sm" type="submit"><Plus size={13} /> Add draft</button>
        </form>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Campaign</th><th>Channel</th><th>Created</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.id}>
                  <td className="small">{c.name}</td>
                  <td className="small muted">{c.channel}</td>
                  <td className="small muted">{c.createdAt}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>
                    <div className="table__actions">
                      <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => { setCampaigns(campaigns.map((x) => x.id === c.id ? { ...x, status: x.status === 'sent' ? 'draft' : 'sent' } : x)); toast(c.status === 'sent' ? 'Marked as draft' : 'Marked as sent (demo)', c.name, 'info'); }} aria-label={`Toggle status of ${c.name}`}><Send size={14} /></button>
                      <button className="icon-btn" style={{ width: 32, height: 32, color: 'var(--danger)' }} onClick={() => setDeleting(c.id)} aria-label={`Delete ${c.name}`}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tiny muted" style={{ marginTop: 'var(--space-3)' }}>Sending email or SMS requires a provider integration and is clearly not active here.</p>
      </div>

      <ConfirmDialog open={Boolean(deleting)} title="Delete campaign draft?" message="This removes the draft from this browser." confirmLabel="Delete" onClose={() => setDeleting(null)} onConfirm={() => { setCampaigns(campaigns.filter((c) => c.id !== deleting)); toast('Draft deleted', undefined, 'info'); }} />
    </>
  );
};
