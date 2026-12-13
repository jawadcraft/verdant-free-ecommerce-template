import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, MapPin, Package, Sun } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { SectionHeading } from '../../components/ui/Display';
import { NewsletterSection } from '../../components/home/sections';

const values = [
  {
    title: 'Honest over hype',
    body: 'We do not claim a plant purifies your air or fixes your mood. We describe what it needs, what it tolerates, and where it struggles.',
  },
  {
    title: 'Living things first',
    body: 'Stock is limited by what we can keep healthy. Plants are inspected before dispatch, and we would rather sell out than send something tired.',
  },
  {
    title: 'Local, with care',
    body: 'Grown and sourced in Pakistan, priced in PKR, delivered with packaging that respects a living thing and a hot climate.',
  },
];

const About = () => {
  useSeo({
    title: 'Our Story | VERDANT',
    description:
      'VERDANT is a plant nursery and botanical homeware brand in Pakistan: honest care notes, considered pots and living plants packed by hand.',
    canonicalPath: '/about',
    image: '/images/brand/story.webp',
  });

  return (
    <>
      <PageIntro
        index="The nursery · Islamabad"
        title="A nursery for living things."
        description="VERDANT is a plant nursery with a simple standard: stock what we can keep alive, describe it honestly, and make the objects around it worth keeping."
        image="/images/brand/story.webp"
        imageAlt="Inside the VERDANT nursery greenhouse"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our story' }]}
      />

      <section className="section container">
        <div className="editorial">
          <div className="editorial__media">
            <img src={asset('/images/brand/nursery.webp')} alt="The nursery storefront with crates of plants" loading="lazy" />
            <span className="editorial__media-caption">The nursery, morning</span>
          </div>
          <div className="editorial__body">
            <span className="index-mark">Why we started</span>
            <h2 className="display-sm">Plants are not decor. They are alive.</h2>
            <p>
              We started VERDANT after buying too many beautiful plants that arrived with no useful information:
              no light requirement beyond a vague icon, no mention of humidity, no honest note about how large
              the plant would become. The plants were treated as products, and they suffered for it.
            </p>
            <p>
              So we built the opposite: a nursery where each listing carries the care facts that actually decide
              survival, where a sold-out plant stays sold out rather than being substituted, and where the pots and
              tools are chosen because they work, not only because they photograph well.
            </p>
            <Link to="/shop" className="link-arrow">Browse the collection <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading index="What we hold to" title="Three standards" />
        <div className="values-grid">
          {values.map((value, i) => (
            <div className="value" key={value.title}>
              <span className="value__index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section--band section">
        <div className="container" style={{ display: 'grid', gap: 'clamp(1.5rem, 4vw, 3rem)', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {[
            { icon: <Leaf size={22} />, title: 'A living catalog', body: 'Stock changes with seasons and growing conditions. Availability online reflects the nursery.' },
            { icon: <MapPin size={22} />, title: 'Rooted in Islamabad', body: 'Our nursery and studio are in Islamabad, with delivery coverage across listed cities.' },
            { icon: <Sun size={22} />, title: 'Built for this climate', body: 'Hot summers, monsoon humidity, dry winters: our care notes speak to Pakistani conditions.' },
            { icon: <Package size={22} />, title: 'Packed with thought', body: 'Root-zone protection, ventilated boxes and a printed care card in every living-plant order.' },
          ].map((item) => (
            <div className="stack gap-3" key={item.title}>
              <span style={{ color: 'var(--botanical)' }}>{item.icon}</span>
              <h3 className="serif" style={{ fontSize: 'var(--text-lg)' }}>{item.title}</h3>
              <p className="small muted" style={{ lineHeight: 1.7 }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="editorial editorial--reverse">
          <div className="editorial__media editorial__media--organic">
            <img src={asset('/images/brand/packaging.webp')} alt="Plant packaging with kraft box and tissue" loading="lazy" />
          </div>
          <div className="editorial__body">
            <span className="index-mark">The details</span>
            <h2 className="display-sm">Everything is editable, including us.</h2>
            <p>
              This storefront is a frontend demonstration: the catalog, inventory, orders and admin console all
              run in your browser. Brand details, delivery rules and payment options live in central configuration
              so a real business could adapt them without rewriting components.
            </p>
            <p className="tiny muted">
              Demo content only. No real business claims, certifications or production integrations are implied.
            </p>
            <Link to="/contact" className="btn btn--outline">Talk to the nursery <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
};

export default About;
