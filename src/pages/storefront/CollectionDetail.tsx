import { Navigate, useParams } from 'react-router-dom';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { CatalogueExperience } from '../../components/products/CatalogueExperience';
import { SectionHeading } from '../../components/ui/Display';
import { CollectionCard } from '../../components/products/CollectionCard';

const CollectionDetail = () => {
  const { slug } = useParams();
  const collections = useCatalogStore((s) => s.collections);
  const products = useCatalogStore((s) => s.products);
  const collection = collections.find((c) => c.slug === slug);

  useSeo({
    title: collection?.seoTitle ?? 'Collection | VERDANT',
    description: collection?.seoDescription ?? 'A curated collection from VERDANT.',
    canonicalPath: `/collections/${slug ?? ''}`,
    image: collection?.image,
  });

  if (!collection) return <Navigate to="/404" replace />;

  const scoped = products.filter((p) => p.collections.includes(collection.slug));
  const related = collections.filter((c) => c.slug !== collection.slug).slice(0, 3);

  return (
    <>
      <PageIntro
        index="Collection"
        title={collection.name}
        description={collection.description}
        image={collection.image}
        imageAlt={`${collection.name} editorial image`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Collections', to: '/collections' }, { label: collection.name }]}
      />
      <div className="container">
        <CatalogueExperience scope={scoped} lockCollections perPage={12} emptyTitle="This collection is being replanted" />
      </div>
      <section className="section container">
        <SectionHeading index="Keep looking" title="Related collections" />
        <div className="collection-grid">
          {related.map((c) => <CollectionCard key={c.id} collection={c} count={products.filter((p) => p.collections.includes(c.slug)).length} />)}
        </div>
      </section>
    </>
  );
};

export default CollectionDetail;
