import { Link } from 'react-router-dom';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { SmartImage } from '../../components/ui/Display';

const Collections = () => {
  const collections = useCatalogStore((s) => s.collections);
  const products = useCatalogStore((s) => s.products);

  useSeo({
    title: 'Curated Plant Collections | VERDANT',
    description:
      'Curated collections for real life: low-maintenance, beginner-friendly, pet-friendly, tropical, balcony gardens and more.',
    canonicalPath: '/collections',
  });

  return (
    <>
      <PageIntro
        index="Edits · 14 collections"
        title="Curated, not crowded."
        description="Small, opinionated collections to help you find the right plant for a room, a routine or a person. Every collection is assembled from what we actually stock."
        image="/images/brand/story.webp"
        imageAlt="Inside the VERDANT nursery greenhouse"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Collections' }]}
      />
      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="collection-grid">
          {collections.map((collection) => {
            const count = products.filter((p) => p.collections.includes(collection.slug)).length;
            return (
              <Link to={`/collections/${collection.slug}`} className="collection-card" key={collection.id}>
                <div className="collection-card__media">
                  <SmartImage src={collection.image} alt={`${collection.name} collection`} />
                </div>
                <span className="collection-card__name">{collection.name}</span>
                <span className="collection-card__tagline">{collection.tagline} · {count} items</span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Collections;
