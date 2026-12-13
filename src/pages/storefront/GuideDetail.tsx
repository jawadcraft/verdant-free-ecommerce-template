import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Leaf, Lightbulb } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { Breadcrumbs, SmartImage } from '../../components/ui/Display';
import { formatPrice } from '../../utils/format';

const GuideDetail = () => {
  const { slug } = useParams();
  const guides = useCatalogStore((s) => s.guides);
  const products = useCatalogStore((s) => s.products);
  const guide = guides.find((g) => g.slug === slug);

  useSeo({
    title: guide?.seoTitle ?? 'Care Guide | VERDANT',
    description: guide?.seoDescription ?? 'A plant care guide from VERDANT.',
    canonicalPath: `/plant-care-guides/${slug ?? ''}`,
    image: guide?.image,
    type: 'article',
    jsonLd: guide
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.seoDescription,
          articleSection: guide.topic,
          publisher: { '@type': 'Organization', name: 'VERDANT' },
        }
      : undefined,
  });

  if (!guide) return <Navigate to="/404" replace />;

  const relatedProducts = guide.relatedProductSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const moreGuides = guides.filter((g) => g.slug !== guide.slug && g.topic === guide.topic).slice(0, 2);

  return (
    <>
      <div className="container" style={{ paddingTop: 'var(--space-5)' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Care guides', to: '/plant-care-guides' },
            { label: guide.title },
          ]}
        />
      </div>
      <article className="guide-article container">
        <div className="guide-body">
          <div className="row gap-3 wrap" style={{ marginBottom: 'var(--space-4)' }}>
            <span className="tag tag--sage">{guide.topic}</span>
            <span className="tiny muted row gap-1"><Clock size={12} /> {guide.readMinutes} min read</span>
          </div>
          <h1 className="display-sm" style={{ marginBottom: 'var(--space-4)' }}>{guide.title}</h1>
          <p className="lede">{guide.intro}</p>
          <div className="guide-body__hero" style={{ marginTop: 'var(--space-6)' }}>
            <SmartImage src={guide.image} alt={`Illustration for ${guide.title}`} eager />
          </div>

          {guide.sections.map((section) => (
            <section className="guide-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.steps && (
                <ol className="guide-steps">
                  {section.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              )}
              {section.tip && (
                <div className="guide-tip">
                  <Lightbulb size={18} style={{ flex: 'none', marginTop: 2 }} />
                  <span><strong>Tip.</strong> {section.tip}</span>
                </div>
              )}
            </section>
          ))}

          <section className="guide-section">
            <h2>Plants mentioned</h2>
            <ul className="prose" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {guide.relatedSpecies.map((species) => <li key={species} style={{ marginBottom: 0 }}>{species}</li>)}
            </ul>
          </section>

          <div className="notice notice--warning" style={{ marginTop: 'var(--space-8)' }}>
            <Leaf size={17} style={{ flex: 'none', marginTop: 2 }} />
            <span>
              This guide is general horticultural information, not a diagnosis. For serious plant disease, pest infestation or
              concerns about a pet that has eaten a plant, consult a qualified professional or veterinarian.
            </span>
          </div>

          <div className="row between wrap gap-4" style={{ marginTop: 'var(--space-8)', borderTop: '1px solid var(--line)', paddingTop: 'var(--space-5)' }}>
            <Link to="/plant-care-guides" className="link-arrow"><ArrowLeft size={14} /> All care guides</Link>
            <Link to="/plant-finder" className="link-arrow">Find a plant for your space <ArrowRight size={14} /></Link>
          </div>
        </div>

        <aside className="guide-aside" aria-label="Related content">
          {relatedProducts.length > 0 && (
            <div className="guide-aside__block">
              <h2 className="guide-aside__title">Products in this guide</h2>
              <div className="guide-aside__products">
                {relatedProducts.map((p) => (
                  <Link to={`/product/${p.slug}`} className="guide-product" key={p.id}>
                    <SmartImage src={p.images[0]?.src ?? ''} alt={p.images[0]?.alt ?? p.name} />
                    <span>
                      <span style={{ display: 'block' }}>{p.name}</span>
                      <span className="tiny muted">{formatPrice(p.price)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {moreGuides.length > 0 && (
            <div className="guide-aside__block">
              <h2 className="guide-aside__title">Keep reading</h2>
              <div className="stack gap-4">
                {moreGuides.map((g) => (
                  <Link to={`/plant-care-guides/${g.slug}`} key={g.id} className="stack gap-1">
                    <span className="tiny muted">{g.readMinutes} min · {g.topic}</span>
                    <span className="serif" style={{ fontSize: 'var(--text-md)', lineHeight: 1.3 }}>{g.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="guide-aside__block" style={{ background: 'var(--forest)', color: 'var(--on-forest)' }}>
            <h2 className="guide-aside__title" style={{ color: 'inherit' }}>Not sure what fits?</h2>
            <p className="small" style={{ opacity: 0.8, marginBottom: 'var(--space-4)' }}>
              Answer five questions and we will narrow the nursery to plants that suit your light, space and routine.
            </p>
            <Link to="/plant-finder" className="btn btn--sm" style={{ background: 'var(--on-forest)', color: 'var(--forest)', borderColor: 'var(--on-forest)' }}>
              Open plant finder
            </Link>
          </div>
        </aside>
      </article>
    </>
  );
};

export default GuideDetail;
