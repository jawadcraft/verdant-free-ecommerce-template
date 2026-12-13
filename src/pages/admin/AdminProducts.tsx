import { asset } from '../../utils/asset';
import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog } from '../../components/ui/Modal';
import { Select } from '../../components/ui/FormField';
import { StatusBadge } from '../../components/ui/Display';
import { categoryBySlug } from '../../data/categories';
import { formatPrice, slugify } from '../../utils/format';
import { toast } from '../../stores/useToastStore';
import type { Product } from '../../types';

export const AdminProducts = () => {
  const products = useCatalogStore((s) => s.products);
  const categories = useCatalogStore((s) => s.categories);
  const deleteProduct = useCatalogStore((s) => s.deleteProduct);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [deleting, setDeleting] = useState<Product | null>(null);

  useSeo({ title: 'Products · Admin | VERDANT', description: 'Manage the product catalog.' });

  const filtered = useMemo(
    () =>
      products
        .filter((p) => (category === 'all' ? true : p.category === category))
        .filter((p) => (status === 'all' ? true : p.status === status))
        .filter((p) => `${p.name} ${p.sku} ${p.subtitle}`.toLowerCase().includes(query.toLowerCase())),
    [products, category, status, query],
  );

  return (
    <>
      <AdminPageHeader
        title="Products"
        description={`${products.length} products · ${filtered.length} shown`}
        actions={<Link to="/admin/products/create" className="btn btn--primary btn--sm"><Plus size={14} /> New product</Link>}
      />

      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={15} />
          <input className="input" placeholder="Search name, SKU, subtitle…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products" />
        </div>
        <div className="admin-toolbar__filters">
          <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </Select>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </Select>
        </div>
      </div>

      <div className="panel panel--flush">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="table__product">
                      <img className="table__thumb" src={asset(p.images[0]?.src)} alt="" />
                      <div>
                        <div className="small">{p.name}</div>
                        <div className="tiny muted">{p.sku} · {p.productType}</div>
                      </div>
                    </div>
                  </td>
                  <td className="small muted">{categoryBySlug(p.category)?.shortName}</td>
                  <td className="small">{formatPrice(p.price)}</td>
                  <td className="small">
                    <span className={p.stock === 0 ? 'badge badge--danger' : p.stock <= 5 ? 'badge badge--warning' : ''}>{p.stock}</span>
                  </td>
                  <td><StatusBadge status={p.status} /></td>
                  <td>
                    <div className="table__actions">
                      <Link to={`/admin/products/${p.id}/edit`} className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`Edit ${p.name}`}><Pencil size={15} /></Link>
                      <button className="icon-btn" style={{ width: 34, height: 34, color: 'var(--danger)' }} onClick={() => setDeleting(p)} aria-label={`Delete ${p.name}`}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6}><p className="small muted" style={{ padding: 'var(--space-6)' }}>No products match those filters.</p></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this product?"
        message={deleting ? `${deleting.name} will be removed from the catalog in this browser. Orders that reference it are kept.` : ''}
        confirmLabel="Delete product"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteProduct(deleting.id);
            toast('Product deleted', deleting.name, 'info');
          }
        }}
      />
    </>
  );
};

const formSchema = z.object({
  name: z.string().min(3, 'Product name is required'),
  subtitle: z.string().min(3, 'Add a short subtitle'),
  category: z.string().min(1, 'Choose a category'),
  productType: z.string().min(2, 'Add a product type'),
  price: z.number().min(1, 'Enter a price'),
  compareAtPrice: z.number().optional(),
  stock: z.number().min(0, 'Stock cannot be negative'),
  sku: z.string().min(2, 'Add a SKU'),
  status: z.enum(['active', 'draft', 'archived']),
  description: z.string().min(20, 'Write at least a sentence'),
  imageUrls: z.string().min(1, 'Add at least one image URL'),
  details: z.string().optional(),
  tags: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  specifications: z.string().optional(),
  botanicalName: z.string().optional(),
  commonName: z.string().optional(),
  light: z.enum(['low', 'medium', 'bright-indirect', 'full-sun']),
  water: z.enum(['low', 'moderate', 'frequent']),
  humidity: z.enum(['low', 'moderate', 'high']),
  difficulty: z.enum(['easy', 'moderate', 'expert']),
  placement: z.enum(['indoor', 'outdoor', 'both']),
  potSize: z.string().optional(),
  matureSize: z.string().optional(),
  soil: z.string().optional(),
  petSafe: z.enum(['true', 'false', 'unknown']),
});
type FormValues = z.infer<typeof formSchema>;

export const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = useCatalogStore((s) => s.products);
  const categories = useCatalogStore((s) => s.categories);
  const collections = useCatalogStore((s) => s.collections);
  const createProduct = useCatalogStore((s) => s.createProduct);
  const updateProduct = useCatalogStore((s) => s.updateProduct);
  const existing = id ? products.find((p) => p.id === id) : undefined;
  const [selectedCollections, setSelectedCollections] = useState<string[]>(existing?.collections ?? []);

  useSeo({ title: `${existing ? 'Edit' : 'New'} Product · Admin | VERDANT`, description: 'Product editor.' });

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: existing
      ? {
          name: existing.name,
          subtitle: existing.subtitle,
          category: existing.category,
          productType: existing.productType,
          price: existing.price,
          compareAtPrice: existing.compareAtPrice,
          stock: existing.stock,
          sku: existing.sku,
          status: existing.status,
          description: existing.description,
          imageUrls: existing.images.map((i) => i.src).join('\n'),
          details: existing.details.join('\n'),
          tags: existing.tags.join(', '),
          seoTitle: existing.seoTitle,
          seoDescription: existing.seoDescription,
          specifications: existing.specifications.map((s) => `${s.label}: ${s.value}`).join('\n'),
          botanicalName: existing.attributes?.botanicalName,
          commonName: existing.attributes?.commonName,
          light: existing.attributes?.light ?? 'bright-indirect',
          water: existing.attributes?.water ?? 'moderate',
          humidity: existing.attributes?.humidity ?? 'moderate',
          difficulty: existing.attributes?.difficulty ?? 'easy',
          placement: existing.attributes?.placement ?? 'indoor',
          potSize: existing.attributes?.potSize,
          matureSize: existing.attributes?.matureSize,
          soil: existing.attributes?.soil,
          petSafe: existing.attributes?.petSafe === true ? 'true' : existing.attributes?.petSafe === false ? 'false' : 'unknown',
        }
      : {
          category: 'indoor-plants',
          status: 'active',
          stock: 10,
          price: 2500,
          light: 'bright-indirect',
          water: 'moderate',
          humidity: 'moderate',
          difficulty: 'easy',
          placement: 'indoor',
          petSafe: 'unknown',
          imageUrls: '',
        },
  });

  if (id && !existing) return <Navigate to="/admin/products" replace />;

  const imageUrls = watch('imageUrls') ?? '';
  const categoryValue = watch('category');
  const isPlantCategory = !['pots-planters', 'gardening-supplies', 'plant-care'].includes(categoryValue);

  const onSubmit = (values: FormValues) => {
    const images = values.imageUrls
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((src, i) => ({ src, alt: `${values.name} product image ${i + 1}` }));

    const specifications = (values.specifications ?? '')
      .split('\n')
      .map((line) => line.split(':'))
      .filter((parts) => parts.length >= 2)
      .map((parts) => ({ label: parts[0].trim(), value: parts.slice(1).join(':').trim() }));

    const attributes = isPlantCategory
      ? {
          botanicalName: values.botanicalName || undefined,
          commonName: values.commonName || undefined,
          plantType: values.productType,
          light: values.light,
          water: values.water,
          humidity: values.humidity,
          soil: values.soil || undefined,
          matureSize: values.matureSize || undefined,
          potSize: values.potSize || undefined,
          petSafe: values.petSafe === 'true' ? true : values.petSafe === 'false' ? false : null,
          difficulty: values.difficulty,
          placement: values.placement,
          growthHabit: undefined,
        }
      : undefined;

    const payload: Omit<Product, 'id'> = {
      slug: existing?.slug ?? slugify(values.name),
      name: values.name,
      subtitle: values.subtitle,
      description: values.description,
      details: (values.details ?? '').split('\n').map((s) => s.trim()).filter(Boolean),
      category: values.category as Product['category'],
      productType: values.productType,
      price: values.price,
      compareAtPrice: values.compareAtPrice || undefined,
      sku: values.sku,
      stock: values.stock,
      rating: existing?.rating ?? 0,
      reviewCount: existing?.reviewCount ?? 0,
      images,
      attributes,
      specifications,
      tags: (values.tags ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean),
      collections: selectedCollections,
      featured: existing?.featured,
      isNew: existing?.isNew,
      bestseller: existing?.bestseller,
      status: values.status,
      seoTitle: values.seoTitle || `${values.name} | VERDANT`,
      seoDescription: values.seoDescription || values.description.slice(0, 155),
    };

    if (existing) {
      updateProduct(existing.id, payload);
      toast('Product updated', values.name);
    } else {
      createProduct(payload);
      toast('Product created', values.name);
    }
    navigate('/admin/products');
  };

  return (
    <>
      <Link to="/admin/products" className="link-arrow" style={{ borderBottom: 0, alignSelf: 'flex-start' }}><ArrowLeft size={14} /> Products</Link>
      <AdminPageHeader
        title={existing ? 'Edit product' : 'New product'}
        description={existing ? `${existing.sku} · changes are saved to this browser` : 'Add a product to the local catalog.'}
      />

      <form className="admin-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <section className="admin-form__section">
          <h2>Basics</h2>
          <div className="form-grid">
            <div className="field span-2">
              <label className="field__label" htmlFor="prod-name">Name</label>
              <input id="prod-name" className="input" {...register('name')} aria-invalid={Boolean(errors.name)} />
              {errors.name && <span className="field__error">{errors.name.message}</span>}
            </div>
            <div className="field span-2">
              <label className="field__label" htmlFor="prod-subtitle">Subtitle</label>
              <input id="prod-subtitle" className="input" {...register('subtitle')} />
              {errors.subtitle && <span className="field__error">{errors.subtitle.message}</span>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-category">Category</label>
              <select id="prod-category" className="select" {...register('category')}>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-type">Product type</label>
              <input id="prod-type" className="input" {...register('productType')} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-price">Price (PKR)</label>
              <input id="prod-price" className="input" type="number" {...register('price', { valueAsNumber: true })} />
              {errors.price && <span className="field__error">{errors.price.message}</span>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-compare">Compare-at price (optional)</label>
              <input id="prod-compare" className="input" type="number" {...register('compareAtPrice', { setValueAs: (v) => (v === '' ? undefined : Number(v)) })} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-stock">Stock</label>
              <input id="prod-stock" className="input" type="number" {...register('stock', { valueAsNumber: true })} />
              {errors.stock && <span className="field__error">{errors.stock.message}</span>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-sku">SKU</label>
              <input id="prod-sku" className="input" {...register('sku')} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-status">Status</label>
              <select id="prod-status" className="select" {...register('status')}>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="prod-tags">Tags (comma separated)</label>
              <input id="prod-tags" className="input" {...register('tags')} />
            </div>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="prod-desc">Description</label>
            <textarea id="prod-desc" className="textarea" rows={4} {...register('description')} />
            {errors.description && <span className="field__error">{errors.description.message}</span>}
          </div>
          <div className="field">
            <label className="field__label" htmlFor="prod-details">Detail bullets (one per line)</label>
            <textarea id="prod-details" className="textarea" rows={3} {...register('details')} />
          </div>
        </section>

        <section className="admin-form__section">
          <h2>Images & collections</h2>
          <div className="field">
            <label className="field__label" htmlFor="prod-images">Image URLs (one per line)</label>
            <textarea id="prod-images" className="textarea" rows={3} placeholder="/images/products/your-image.webp" {...register('imageUrls')} />
            {errors.imageUrls && <span className="field__error">{errors.imageUrls.message}</span>}
          </div>
          <div className="image-preview-grid">
            {imageUrls.split('\n').filter(Boolean).slice(0, 6).map((src) => (
              <img key={src} className="image-preview" src={asset(src)} alt="" onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '0.3'; }} />
            ))}
          </div>
          <div className="field">
            <span className="field__label">Collections</span>
            <div className="row gap-4 wrap">
              {collections.map((c) => (
                <label className="check" key={c.slug} style={{ fontSize: 'var(--text-xs)' }}>
                  <input
                    type="checkbox"
                    checked={selectedCollections.includes(c.slug)}
                    onChange={(e) =>
                      setSelectedCollections((prev) => e.target.checked ? [...prev, c.slug] : prev.filter((s) => s !== c.slug))
                    }
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </div>
        </section>

        {isPlantCategory && (
          <section className="admin-form__section">
            <h2>Plant attributes</h2>
            <div className="form-grid">
              <div className="field">
                <label className="field__label" htmlFor="prod-botanical">Botanical name</label>
                <input id="prod-botanical" className="input" {...register('botanicalName')} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-common">Common name</label>
                <input id="prod-common" className="input" {...register('commonName')} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-light">Light</label>
                <select id="prod-light" className="select" {...register('light')}>
                  <option value="low">Low</option><option value="medium">Medium</option><option value="bright-indirect">Bright indirect</option><option value="full-sun">Full sun</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-water">Water</label>
                <select id="prod-water" className="select" {...register('water')}>
                  <option value="low">Low</option><option value="moderate">Moderate</option><option value="frequent">Frequent</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-humidity">Humidity</label>
                <select id="prod-humidity" className="select" {...register('humidity')}>
                  <option value="low">Low</option><option value="moderate">Moderate</option><option value="high">High</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-difficulty">Care difficulty</label>
                <select id="prod-difficulty" className="select" {...register('difficulty')}>
                  <option value="easy">Easy</option><option value="moderate">Moderate</option><option value="expert">Expert</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-placement">Placement</label>
                <select id="prod-placement" className="select" {...register('placement')}>
                  <option value="indoor">Indoor</option><option value="outdoor">Outdoor</option><option value="both">Both</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-pet">Pet safety</label>
                <select id="prod-pet" className="select" {...register('petSafe')}>
                  <option value="unknown">Not verified</option><option value="true">Listed pet-safe</option><option value="false">Toxic if chewed</option>
                </select>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-pot">Pot size</label>
                <input id="prod-pot" className="input" {...register('potSize')} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="prod-mature">Mature size</label>
                <input id="prod-mature" className="input" {...register('matureSize')} />
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="prod-soil">Soil</label>
                <input id="prod-soil" className="input" {...register('soil')} />
              </div>
            </div>
          </section>
        )}

        <section className="admin-form__section">
          <h2>Specifications & SEO</h2>
          <div className="field">
            <label className="field__label" htmlFor="prod-specs">Specifications (one per line, “Label: value”)</label>
            <textarea id="prod-specs" className="textarea" rows={3} placeholder="Dimensions: 16 cm × 18 cm" {...register('specifications')} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="prod-seo-title">SEO title</label>
            <input id="prod-seo-title" className="input" {...register('seoTitle')} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="prod-seo-desc">SEO description</label>
            <textarea id="prod-seo-desc" className="textarea" rows={2} {...register('seoDescription')} />
          </div>
        </section>

        <div className="admin-form__actions">
          <button type="submit" className="btn btn--primary">{existing ? 'Save changes' : 'Create product'}</button>
          <button type="button" className="btn btn--ghost" onClick={() => navigate('/admin/products')}>Cancel</button>
          <span className="tiny muted" style={{ marginLeft: 'auto' }}>Changes apply to this browser’s demo catalog.</span>
        </div>
      </form>
    </>
  );
};
