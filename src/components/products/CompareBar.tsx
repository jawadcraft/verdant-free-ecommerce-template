import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCompareStore } from '../../stores/useListStore';
import { useCatalogStore } from '../../stores/useCatalogStore';

export const CompareBar = () => {
  const { productIds, clear } = useCompareStore();
  const products = useCatalogStore((s) => s.products);
  const items = productIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="compare-bar" role="region" aria-label="Compare products">
      <div className="compare-bar__items">
        {items.map((p) => p && (
          <span key={p.id} className="compare-bar__item" title={p.name}>
            <img src={asset(p.images[0]?.src)} alt="" />
            <span>{p.name}</span>
          </span>
        ))}
      </div>
      <div className="row gap-3">
        <button className="icon-btn" onClick={clear} aria-label="Clear compare list"><X size={17} /></button>
        <Link to="/compare" className="btn btn--primary btn--sm">Compare ({items.length})</Link>
      </div>
    </div>
  );
};
