import { asset } from '../../utils/asset';
import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog, Modal } from '../../components/ui/Modal';
import { toast } from '../../stores/useToastStore';
import { slugify } from '../../utils/format';
import type { Category, Collection } from '../../types';
import { categoryBySlug } from '../../data/categories';

const emptyCategory: Category = {
  slug: '' as Category['slug'],
  name: '',
  shortName: '',
  tagline: '',
  description: '',
  image: '',
  seoTitle: '',
  seoDescription: '',
};

export const AdminCategories = () => {
  const { categories, products, upsertCategory, deleteCategory } = useCatalogStore();
  const [editing, setEditing] = useState<Category | null>(null);
  const [originalSlug, setOriginalSlug] = useState<string | undefined>();
  const [deleting, setDeleting] = useState<Category | null>(null);

  useSeo({ title: 'Categories · Admin | VERDANT', description: 'Manage plant departments.' });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const slug = editing.slug || slugify(editing.name);
    if (!editing.name.trim() || !slug) {
      toast('Missing details', 'Name and slug are required.', 'error');
      return;
    }
    upsertCategory({ ...editing, slug, shortName: editing.shortName || editing.name }, originalSlug);
    toast(originalSlug ? 'Category updated' : 'Category created', editing.name);
    setEditing(null);
  };

  return (
    <>
      <AdminPageHeader
        title="Categories"
        description="The seven departments of the nursery (editable)."
        actions={<button className="btn btn--primary btn--sm" onClick={() => { setEditing({ ...emptyCategory }); setOriginalSlug(undefined); }}><Plus size={14} /> New category</button>}
      />
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Category</th><th>Slug</th><th>Products</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.slug}>
                  <td>
                    <div className="table__product">
                      <img className="table__thumb" src={asset(c.image)} alt="" />
                      <div>
                        <div className="small">{c.name}</div>
                        <div className="tiny muted">{c.tagline}</div>
                      </div>
                    </div>
                  </td>
                  <td className="small muted">/{c.slug}</td>
                  <td className="small">{products.filter((p) => p.category === c.slug).length}</td>
                  <td>
                    <div className="table__actions">
                      <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => { setEditing({ ...c }); setOriginalSlug(c.slug); }} aria-label={`Edit ${c.name}`}><Pencil size={15} /></button>
                      <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(c)} aria-label={`Delete ${c.name}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={originalSlug ? 'Edit category' : 'New category'} wide>
        {editing && (
          <form className="stack gap-4" onSubmit={save}>
            <div className="form-grid">
              <div className="field">
                <label className="field__label" htmlFor="cat-name">Name</label>
                <input id="cat-name" className="input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="cat-short">Short name</label>
                <input id="cat-short" className="input" value={editing.shortName} onChange={(e) => setEditing({ ...editing, shortName: e.target.value })} />
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="cat-tagline">Tagline</label>
                <input id="cat-tagline" className="input" value={editing.tagline} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} />
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="cat-desc">Description</label>
                <textarea id="cat-desc" className="textarea" rows={3} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="cat-image">Image URL</label>
                <input id="cat-image" className="input" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="cat-seo-title">SEO title</label>
                <input id="cat-seo-title" className="input" value={editing.seoTitle} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="cat-seo-desc">SEO description</label>
                <input id="cat-seo-desc" className="input" value={editing.seoDescription} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} />
              </div>
            </div>
            <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn--primary" type="submit">Save category</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete category?"
        message={deleting ? `${deleting.name} will be removed. Products in it keep their category slug but the department page will 404.` : ''}
        confirmLabel="Delete category"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteCategory(deleting.slug);
            toast('Category deleted', deleting.name, 'info');
          }
        }}
      />
    </>
  );
};

const emptyCollection: Collection = {
  id: '',
  slug: '',
  name: '',
  tagline: '',
  description: '',
  image: '',
  seoTitle: '',
  seoDescription: '',
};

export const AdminCollections = () => {
  const { collections, products, upsertCollection, deleteCollection } = useCatalogStore();
  const [editing, setEditing] = useState<Collection | null>(null);
  const [originalSlug, setOriginalSlug] = useState<string | undefined>();
  const [deleting, setDeleting] = useState<Collection | null>(null);

  useSeo({ title: 'Collections · Admin | VERDANT', description: 'Manage curated collections.' });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const slug = editing.slug || slugify(editing.name);
    if (!editing.name.trim() || !slug) {
      toast('Missing details', 'Name is required.', 'error');
      return;
    }
    upsertCollection({ ...editing, slug, id: editing.id || `col-${Date.now()}` }, originalSlug);
    toast(originalSlug ? 'Collection updated' : 'Collection created', editing.name);
    setEditing(null);
  };

  return (
    <>
      <AdminPageHeader
        title="Collections"
        description="Curated edits used across the storefront and filters."
        actions={<button className="btn btn--primary btn--sm" onClick={() => { setEditing({ ...emptyCollection }); setOriginalSlug(undefined); }}><Plus size={14} /> New collection</button>}
      />
      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Collection</th><th>Tagline</th><th>Products</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {collections.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="table__product">
                      <img className="table__thumb" src={asset(c.image)} alt="" />
                      <div><div className="small">{c.name}</div><div className="tiny muted">/{c.slug}</div></div>
                    </div>
                  </td>
                  <td className="small muted">{c.tagline}</td>
                  <td className="small">{products.filter((p) => p.collections.includes(c.slug)).length}</td>
                  <td>
                    <div className="table__actions">
                      <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => { setEditing({ ...c }); setOriginalSlug(c.slug); }} aria-label={`Edit ${c.name}`}><Pencil size={15} /></button>
                      <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(c)} aria-label={`Delete ${c.name}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={originalSlug ? 'Edit collection' : 'New collection'} wide>
        {editing && (
          <form className="stack gap-4" onSubmit={save}>
            <div className="form-grid">
              <div className="field">
                <label className="field__label" htmlFor="col-name">Name</label>
                <input id="col-name" className="input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="col-tagline">Tagline</label>
                <input id="col-tagline" className="input" value={editing.tagline} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} />
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="col-desc">Description</label>
                <textarea id="col-desc" className="textarea" rows={3} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="col-image">Image URL</label>
                <input id="col-image" className="input" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="col-seo-title">SEO title</label>
                <input id="col-seo-title" className="input" value={editing.seoTitle} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="col-seo-desc">SEO description</label>
                <input id="col-seo-desc" className="input" value={editing.seoDescription} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} />
              </div>
            </div>
            <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn--ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn--primary" type="submit">Save collection</button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete collection?"
        message={deleting ? `${deleting.name} will be removed from the storefront. Products keep their other collections.` : ''}
        confirmLabel="Delete collection"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteCollection(deleting.slug);
            toast('Collection deleted', deleting.name, 'info');
          }
        }}
      />
    </>
  );
};

/* Keep the unused import honest for future category work. */
export const categoryLookup = categoryBySlug;
