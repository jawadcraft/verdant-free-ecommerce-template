import { useParams, Navigate } from 'react-router-dom';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { CatalogueExperience } from '../../components/products/CatalogueExperience';

const CategoryPage = () => {
  const { slug } = useParams();
  const categories = useCatalogStore((s) => s.categories);
  const products = useCatalogStore((s) => s.products);
  const category = categories.find((c) => c.slug === slug);

  useSeo({
    title: category?.seoTitle ?? 'Category | VERDANT',
    description: category?.seoDescription ?? 'Browse plants and garden essentials at VERDANT.',
    canonicalPath: `/category/${slug ?? ''}`,
    image: category?.image,
  });

  if (!category) return <Navigate to="/404" replace />;

  const scoped = products.filter((p) => p.category === category.slug);

  return (
    <>
      <PageIntro
        index={`Department · ${String(categories.findIndex((c) => c.slug === category.slug) + 1).padStart(2, '0')}`}
        title={category.name}
        description={category.description}
        image={category.image}
        imageAlt={`${category.name} at VERDANT`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: category.name }]}
      />
      <div className="container">
        <CatalogueExperience scope={scoped} lockCategories perPage={12} />
      </div>
    </>
  );
};

export default CategoryPage;
