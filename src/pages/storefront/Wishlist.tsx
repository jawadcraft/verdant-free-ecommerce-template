import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../../stores/useListStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { EmptyState } from '../../components/ui/Display';
import { ProductGrid } from '../../components/products/ProductCard';
import { PageIntro } from '../../components/common/PageIntro';

const Wishlist = () => {
  const wishlist = useWishlistStore();
  const products = useCatalogStore((s) => s.products);
  const saved = wishlist.productIds.map((id) => products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  useSeo({
    title: 'Your Wishlist | VERDANT',
    description: 'Plants and objects you have saved from the VERDANT nursery.',
    canonicalPath: '/wishlist',
  });

  return (
    <>
      <PageIntro
        index={`Saved · ${saved.length} items`}
        title="Kept for later."
        description="Your wishlist lives in this browser. Nothing is reserved until you check out."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]}
      />
      <div className="container section" style={{ paddingTop: 0 }}>
        {saved.length > 0 ? (
          <>
            <div className="row between wrap gap-4" style={{ marginBottom: 'var(--space-6)' }}>
              <span className="small muted">{saved.length} saved</span>
              <button className="btn btn--ghost btn--sm" onClick={wishlist.clear}>Clear wishlist</button>
            </div>
            <ProductGrid products={saved} />
          </>
        ) : (
          <EmptyState
            icon={<Heart size={30} strokeWidth={1.2} />}
            title="Nothing saved yet"
            description="Tap the heart on any plant or object to keep it here while you decide."
            action={<Link to="/shop" className="btn btn--primary">Browse the nursery</Link>}
          />
        )}
      </div>
    </>
  );
};

export default Wishlist;
