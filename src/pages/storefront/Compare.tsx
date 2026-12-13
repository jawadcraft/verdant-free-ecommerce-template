import { Link, useNavigate } from 'react-router-dom';
import { Scale, X } from 'lucide-react';
import { useCompareStore } from '../../stores/useListStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useCartStore } from '../../stores/useCartStore';
import { toast } from '../../stores/useToastStore';
import { useSeo } from '../../hooks/useSeo';
import { EmptyState, SmartImage } from '../../components/ui/Display';
import { Price, Rating } from '../../components/ui/ProductBits';
import { categoryBySlug } from '../../data/categories';
import { difficultyLabel, formatPrice, lightLabel, placementLabel, waterLabel } from '../../utils/format';

const Compare = () => {
  const { productIds, remove, clear } = useCompareStore();
  const products = useCatalogStore((s) => s.products);
  const add = useCartStore((s) => s.add);
  const navigate = useNavigate();
  const items = productIds.map((id) => products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  useSeo({
    title: 'Compare Plants | VERDANT',
    description: 'Compare light, water, care level and price across up to four plants side by side.',
    canonicalPath: '/compare',
  });

  const rows: { label: string; render: (p: (typeof items)[number]) => React.ReactNode }[] = [
    { label: 'Price', render: (p) => <Price value={p.price} compareAt={p.compareAtPrice} /> },
    { label: 'Category', render: (p) => categoryBySlug(p.category)?.name ?? p.category },
    { label: 'Type', render: (p) => p.productType },
    { label: 'Rating', render: (p) => <Rating value={p.rating} count={p.reviewCount} /> },
    { label: 'Light', render: (p) => (p.attributes ? lightLabel[p.attributes.light] : 'Not applicable') },
    { label: 'Water', render: (p) => (p.attributes ? waterLabel[p.attributes.water] : 'Not applicable') },
    { label: 'Care level', render: (p) => (p.attributes ? difficultyLabel[p.attributes.difficulty] : 'Not applicable') },
    { label: 'Placement', render: (p) => (p.attributes ? placementLabel[p.attributes.placement] : 'Not applicable') },
    { label: 'Pet safety', render: (p) => (p.attributes?.petSafe === true ? 'Listed pet-safe' : p.attributes?.petSafe === false ? 'Toxic if chewed' : 'Not verified') },
    { label: 'Pot size', render: (p) => p.attributes?.potSize ?? p.specifications.find((s) => s.label === 'Dimensions')?.value ?? '—' },
    { label: 'Mature size', render: (p) => p.attributes?.matureSize ?? '—' },
    { label: 'Availability', render: (p) => (p.stock > 0 ? `${p.stock} in stock` : 'Sold out') },
    {
      label: '',
      render: (p) => (
        <button
          className="btn btn--outline btn--sm"
          disabled={p.stock <= 0}
          onClick={() => {
            add(p.id);
            toast('Added to cart', p.name);
          }}
        >
          Add to cart
        </button>
      ),
    },
  ];

  return (
    <div className="container section">
      <div className="row between wrap gap-4" style={{ marginBottom: 'var(--space-6)' }}>
        <div>
          <span className="index-mark">Side by side</span>
          <h1 className="display-sm" style={{ marginTop: 'var(--space-2)' }}>Compare ({items.length}/4)</h1>
        </div>
        {items.length > 0 && (
          <div className="row gap-3">
            <button className="btn btn--ghost btn--sm" onClick={clear}>Clear all</button>
            <button className="btn btn--primary btn--sm" onClick={() => navigate('/shop')}>Keep shopping</button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Scale size={30} strokeWidth={1.2} />}
          title="Nothing to compare yet"
          description="Use the leaf icon on a product card, or the compare button on a product page, to add up to four items."
          action={<Link to="/shop" className="btn btn--primary">Browse plants</Link>}
        />
      ) : (
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Attribute</th>
                {items.map((p) => (
                  <th key={p.id} scope="col" style={{ minWidth: 200 }}>
                    <div className="compare-product">
                      <button className="icon-btn" style={{ alignSelf: 'flex-end', width: 30, height: 30 }} onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from comparison`}>
                        <X size={15} />
                      </button>
                      <SmartImage src={p.images[0]?.src ?? ''} alt={p.images[0]?.alt ?? p.name} style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 'var(--radius-xs)' }} />
                      <Link to={`/product/${p.slug}`} className="serif" style={{ fontSize: 'var(--text-md)', textTransform: 'none', letterSpacing: 0, color: 'var(--ink)' }}>
                        {p.name}
                      </Link>
                      <span className="tiny muted" style={{ textTransform: 'none', letterSpacing: 0 }}>{formatPrice(p.price)}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {items.map((p) => <td key={p.id}>{row.render(p)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Compare;
