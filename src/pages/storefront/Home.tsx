import { useMemo } from 'react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import {
  BrandStatement,
  CareTeaser,
  CategoryShowcase,
  EditorialFeature,
  GalleryStrip,
  HomeHero,
  NewsletterSection,
  ProductSection,
  SeasonalBanner,
  TestimonialsSection,
  Ticker,
} from '../../components/home/sections';

const Home = () => {
  const products = useCatalogStore((s) => s.products);
  const guides = useCatalogStore((s) => s.guides);

  useSeo({
    title: 'VERDANT - Free React eCommerce Template for Plant Nurseries',
    description:
      'Free open-source React + TypeScript eCommerce website template for plant nurseries and botanical shops: premium storefront, customer dashboard, admin console, SEO-ready and free to download.',
    canonicalPath: '/',
    image: '/images/brand/og-cover.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Store',
      name: 'VERDANT - The Living Collection',
      description: 'Open-source plant nursery and botanical homeware eCommerce template built with React and TypeScript.',
      address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
      currenciesAccepted: 'PKR',
      sameAs: ['https://github.com/jawadiftikhar-dev/verdant-free-ecommerce-template'],
    },
  });

  const indoorShortlist = useMemo(
    () =>
      products
        .filter((p) => p.category === 'indoor-plants')
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5),
    [products],
  );
  const newArrivals = useMemo(() => {
    const fresh = products.filter((p) => p.isNew);
    const rest = products.filter((p) => !p.isNew).slice(0, 6 - fresh.length);
    return [...fresh, ...rest].slice(0, 6);
  }, [products]);
  const outdoorPicks = useMemo(() => products.filter((p) => p.category === 'outdoor-plants').slice(0, 4), [products]);
  const floweringPicks = useMemo(() => products.filter((p) => p.category === 'flowering-plants').slice(0, 4), [products]);
  const potPicks = useMemo(() => products.filter((p) => p.category === 'pots-planters').slice(0, 4), [products]);

  return (
    <>
      <HomeHero />
      <Ticker />
      <CategoryShowcase />

      <ProductSection
        index="02 · Best sellers"
        title="The indoor shortlist"
        description="The houseplants we recommend most often, chosen for real rooms rather than ideal ones."
        products={indoorShortlist}
        to="/collections/best-indoor-plants"
        linkLabel="The indoor collection"
      />

      <ProductSection
        index="03 · Just in"
        title="New to the collection"
        description="Fresh arrivals from the nursery, including a few that will not last long."
        products={newArrivals}
        to="/shop?sort=newest"
      />

      <EditorialFeature
        index="04 · Low-maintenance"
        title="Plants for lives that are already full."
        body="Forgiving by nature: snake plants, ZZ plants, pothos and hardy succulents that tolerate a busy week and a dim corner. Start with one, learn its rhythm, then grow the collection."
        image="/images/lifestyle/living-room.webp"
        imageAlt="A calm living room corner with a monstera and fiddle-leaf fig in ceramic pots"
        cta={{ label: 'Shop low-maintenance', to: '/collections/low-maintenance' }}
        caption="Slow light, living room"
        reverse
      />

      <ProductSection
        index="05 · Outdoors"
        title="For balconies and courtyards"
        description="Sun-loving shrubs and structural greenery with the seasonal notes they need."
        products={outdoorPicks}
        to="/category/outdoor-plants"
      />

      <SeasonalBanner />

      <ProductSection
        index="06 · In flower"
        title="Flowering, in season"
        description="Roses, jasmine, bougainvillea and companions that bring colour and scent to a space."
        products={floweringPicks}
        to="/category/flowering-plants"
      />

      <EditorialFeature
        index="07 · Objects"
        title="A good pot changes everything."
        body="Breathable terracotta for plants that hate wet roots. Matte stoneware for the tabletop. Woven baskets that soften a corner. Every planter in the collection is chosen for drainage and proportion first, looks second."
        image="/images/categories/pots-planters.webp"
        imageAlt="Collection of ceramic, terracotta and woven planters"
        cta={{ label: 'Shop pots & planters', to: '/category/pots-planters' }}
        organic
        caption="The planter edit"
      />

      <ProductSection
        index="08 · Objects"
        title="Planters with a point of view"
        products={potPicks}
        to="/category/pots-planters"
      />

      <CareTeaser guides={guides} />

      <BrandStatement />

      <TestimonialsSection />

      <NewsletterSection />

      <GalleryStrip />
    </>
  );
};

export default Home;
