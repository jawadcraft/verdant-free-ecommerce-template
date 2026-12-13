import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { SmartImage, EmptyState } from '../../components/ui/Display';
import { guideTopics } from '../../data/guides';
import type { PlantCareGuide } from '../../types';

export const GuideCard = ({ guide }: { guide: PlantCareGuide }) => (
  <Link to={`/plant-care-guides/${guide.slug}`} className="guide-card">
    <div className="guide-card__media">
      <SmartImage src={guide.image} alt={`Illustration for ${guide.title}`} />
    </div>
    <div className="guide-card__meta">
      <span>{guide.topic}</span><span aria-hidden="true">·</span>
      <span className="row gap-1"><Clock size={11} /> {guide.readMinutes} min</span>
    </div>
    <h2 className="guide-card__title">{guide.title}</h2>
    <p className="guide-card__excerpt">{guide.excerpt}</p>
    <span className="link-arrow" style={{ borderBottom: 0, padding: 0 }}>Read the guide <ArrowRight size={13} /></span>
  </Link>
);

const Guides = () => {
  const guides = useCatalogStore((s) => s.guides);
  const [topic, setTopic] = useState<string>('All');

  useSeo({
    title: 'Plant Care Guides | VERDANT',
    description:
      'Practical plant care guides: watering, light, soil, repotting, seasonal care in Pakistan, pests, pruning and species-specific advice.',
    canonicalPath: '/plant-care-guides',
  });

  const published = useMemo(() => guides.filter((g) => g.status === 'published'), [guides]);
  const filtered = topic === 'All' ? published : published.filter((g) => g.topic === topic);

  return (
    <>
      <PageIntro
        index={`Journal · ${published.length} guides`}
        title="Care notes, written plainly."
        description="Short, useful guides for keeping plants alive in real homes: what to check, what to change, and what to leave alone. General guidance only; for serious disease or infestation, consult a professional."
        image="/images/guides/species.webp"
        imageAlt="A row of houseplants in matched terracotta pots"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Care guides' }]}
      />
      <section className="section container" style={{ paddingTop: 'var(--space-2)' }}>
        <div className="row gap-2 wrap" style={{ marginBottom: 'var(--space-8)' }} role="group" aria-label="Filter guides by topic">
          {guideTopics.map((t) => (
            <button key={t} className={`chip${topic === t ? ' chip--active' : ''}`} aria-pressed={topic === t} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
        {filtered.length > 0 ? (
          <div className="guides-grid">
            {filtered.map((guide) => <GuideCard key={guide.id} guide={guide} />)}
          </div>
        ) : (
          <EmptyState title="No guides in this topic yet" description="Try another topic or browse all care guides." action={<button className="btn btn--outline btn--sm" onClick={() => setTopic('All')}>All guides</button>} />
        )}
      </section>
    </>
  );
};

export default Guides;
