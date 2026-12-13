import { Link } from 'react-router-dom';
import type { Collection } from '../../types';
import { SmartImage } from '../ui/Display';

export const CollectionCard = ({ collection, count }: { collection: Collection; count?: number }) => (
  <Link to={`/collections/${collection.slug}`} className="collection-card">
    <div className="collection-card__media">
      <SmartImage src={collection.image} alt={`${collection.name} collection`} />
    </div>
    <span className="collection-card__name">{collection.name}</span>
    <span className="collection-card__tagline">
      {collection.tagline}{typeof count === 'number' ? ` · ${count} items` : ''}
    </span>
  </Link>
);
