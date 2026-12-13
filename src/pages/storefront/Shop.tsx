import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { CatalogueExperience } from '../../components/products/CatalogueExperience';
import { categories } from '../../data/categories';
import { Link } from 'react-router-dom';

const Shop = () => {
  const products = useCatalogStore((s) => s.products);

  useSeo({
    title: 'Shop All Plants, Pots & Garden Supplies | VERDANT',
    description:
      'Browse the full VERDANT nursery: indoor and outdoor plants, flowering plants, succulents and cacti, pots, gardening tools and plant care products.',
    canonicalPath: '/shop',
    image: '/images/categories/indoor-plants.webp',
  });

  return (
    <>
      <PageIntro
        index="The nursery · All departments"
        title="Everything, growing."
        description="Fifty considered things: living plants, honest pots, tools that last. Use the filters to narrow by light, care level, placement or price."
        image="/images/lifestyle/living-room.webp"
        imageAlt="A calm living room corner filled with plants"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Shop' }]}
      />
      <div className="container" style={{ paddingBottom: 'var(--space-8)' }}>
        <div className="row gap-2 wrap">
          {categories.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="chip">{c.name}</Link>
          ))}
        </div>
      </div>
      <div className="container">
        <CatalogueExperience scope={products} perPage={12} />
      </div>
    </>
  );
};

export default Shop;
