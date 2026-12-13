import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Sprout } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { ProductGrid } from '../../components/products/ProductCard';
import { EmptyState } from '../../components/ui/Display';
import type { LightNeed, Placement } from '../../types';

type Choice<T extends string> = T | 'any';

const lightOptions: { value: Choice<LightNeed>; label: string; hint: string }[] = [
  { value: 'low', label: 'Low light', hint: 'Dim room, north window, hallway' },
  { value: 'medium', label: 'Medium light', hint: 'Filtered daylight, a few metres from a window' },
  { value: 'bright-indirect', label: 'Bright, indirect', hint: 'Well-lit near a window, no harsh sun' },
  { value: 'full-sun', label: 'Direct sun', hint: 'Sunny balcony, windowsill or garden' },
  { value: 'any', label: 'Not sure', hint: 'Show everything' },
];

const lightRank: Record<LightNeed, number> = { low: 0, medium: 1, 'bright-indirect': 2, 'full-sun': 3 };

const spaceOptions = [
  { value: 'any', label: 'Any space' },
  { value: 'desk', label: 'Desk / shelf' },
  { value: 'floor', label: 'Floor / corner' },
  { value: 'hanging', label: 'Hanging / trailing' },
] as const;

const spaceTags: Record<string, string[]> = {
  desk: ['desk', 'compact', 'small-space', 'succulent'],
  floor: ['statement', 'large', 'tree'],
  hanging: ['trailing', 'hanging', 'fern'],
};

const PlantFinder = () => {
  const products = useCatalogStore((s) => s.products);
  const [light, setLight] = useState<Choice<LightNeed>>('any');
  const [placement, setPlacement] = useState<Choice<Placement>>('any');
  const [space, setSpace] = useState<string>('any');
  const [maintenance, setMaintenance] = useState<'easy' | 'moderate' | 'any'>('any');
  const [type, setType] = useState<'foliage' | 'flowering' | 'succulent' | 'any'>('any');
  const [petSafe, setPetSafe] = useState(false);

  useSeo({
    title: 'Plant Finder | VERDANT',
    description:
      'Find plants for your light, space and routine. Filter the VERDANT nursery by sunlight, placement, maintenance, plant type and pet safety.',
    canonicalPath: '/plant-finder',
  });

  const matches = useMemo(() => {
    return products.filter((p) => {
      const a = p.attributes;
      if (!a) return false;
      if (light !== 'any' && lightRank[a.light] > lightRank[light]) return false;
      if (placement !== 'any' && !(a.placement === placement || a.placement === 'both')) return false;
      if (space !== 'any' && !p.tags.some((t) => spaceTags[space]?.includes(t))) return false;
      if (maintenance === 'easy' && a.difficulty !== 'easy') return false;
      if (maintenance === 'moderate' && a.difficulty === 'expert') return false;
      if (type === 'flowering' && !a.flowering) return false;
      if (type === 'succulent' && p.category !== 'succulents-cacti') return false;
      if (type === 'foliage' && (a.flowering || p.category === 'succulents-cacti')) return false;
      if (petSafe && a.petSafe !== true) return false;
      return true;
    });
  }, [products, light, placement, space, maintenance, type, petSafe]);

  const reset = () => {
    setLight('any');
    setPlacement('any');
    setSpace('any');
    setMaintenance('any');
    setType('any');
    setPetSafe(false);
  };

  const ChoiceGroup = <T extends string,>({ options, value, onChange, label }: { options: { value: T; label: string; hint?: string }[]; value: T; onChange: (v: T) => void; label: string }) => (
    <div className="finder-options" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} className={`chip${value === o.value ? ' chip--active' : ''}`} aria-pressed={value === o.value} onClick={() => onChange(o.value)} title={o.hint}>
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <PageIntro
        index="Discovery · Five questions"
        title="Find a plant that fits."
        description="Tell us about your light, your space and how much attention you want to give. We will narrow the nursery to plants that genuinely suit those conditions. This is a filter, not a diagnosis."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Plant finder' }]}
      />

      <section className="container">
        <div className="finder">
          <div className="finder__head">
            <span className="index-mark">Your conditions</span>
            <h2 className="display-sm" style={{ fontSize: 'var(--text-2xl)' }}>A few honest answers</h2>
            <p className="small muted">Skip anything you are unsure about with “Not sure” or “Any”.</p>
          </div>
          <div className="finder__body">
            <div className="finder-group">
              <h3>Available sunlight</h3>
              <p>How bright is the spot, on a normal day?</p>
              <ChoiceGroup options={lightOptions} value={light} onChange={setLight} label="Available sunlight" />
            </div>
            <div className="finder-group">
              <h3>Where will it live?</h3>
              <p>Indoors, outdoors, or both?</p>
              <ChoiceGroup
                options={[
                  { value: 'indoor', label: 'Indoors' },
                  { value: 'outdoor', label: 'Outdoors' },
                  { value: 'both', label: 'Either' },
                  { value: 'any', label: 'Not sure' },
                ]}
                value={placement}
                onChange={setPlacement}
                label="Placement"
              />
            </div>
            <div className="finder-group">
              <h3>Space available</h3>
              <p>Where would the pot sit?</p>
              <ChoiceGroup options={spaceOptions.map((o) => ({ ...o }))} value={space} onChange={setSpace} label="Space" />
            </div>
            <div className="finder-group">
              <h3>How much upkeep?</h3>
              <p>Be honest. Plants do better with accurate expectations.</p>
              <ChoiceGroup
                options={[
                  { value: 'easy', label: 'Easy', hint: 'Forgiving, low attention' },
                  { value: 'moderate', label: 'Moderate', hint: 'Weekly check-in' },
                  { value: 'any', label: 'Any' },
                ]}
                value={maintenance}
                onChange={setMaintenance}
                label="Maintenance"
              />
            </div>
            <div className="finder-group">
              <h3>Desired kind</h3>
              <p>Foliage, flowers, or something spiky?</p>
              <ChoiceGroup
                options={[
                  { value: 'foliage', label: 'Foliage' },
                  { value: 'flowering', label: 'Flowering' },
                  { value: 'succulent', label: 'Succulent' },
                  { value: 'any', label: 'Any' },
                ]}
                value={type}
                onChange={setType}
                label="Plant type"
              />
            </div>
            <div className="finder-group">
              <h3>Pet household?</h3>
              <p>Only shows plants whose pet-safety status is verified as safe.</p>
              <label className="switch">
                <input type="checkbox" checked={petSafe} onChange={(e) => setPetSafe(e.target.checked)} />
                <span className="switch__track" aria-hidden="true" />
                <span>Only verified pet-safe plants</span>
              </label>
            </div>
          </div>
          <div className="finder__foot">
            <span className="small muted" aria-live="polite"><strong style={{ color: 'var(--ink)' }}>{matches.length}</strong> plants match your conditions</span>
            <div className="row gap-2">
              <button className="btn btn--ghost btn--sm" onClick={reset}><RotateCcw size={14} /> Reset</button>
              <a href="#matches" className="btn btn--primary btn--sm">See matches</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section container finder-matches" id="matches">
        <div className="row between wrap gap-4" style={{ marginBottom: 'var(--space-6)' }}>
          <h2 className="display-sm" style={{ fontSize: 'var(--text-2xl)' }}>Matching plants</h2>
          <span className="tiny muted row gap-2"><Sprout size={14} /> Ranked by our featured order</span>
        </div>
        {matches.length > 0 ? (
          <ProductGrid products={matches} />
        ) : (
          <EmptyState
            title="No plant matches all of that yet"
            description="Try relaxing one condition: more light, any space, or a lower maintenance level."
            action={<button className="btn btn--outline btn--sm" onClick={reset}>Reset the finder</button>}
          />
        )}
        <div className="notice" style={{ marginTop: 'var(--space-8)' }}>
          <span>
            Need a second opinion? Our <Link to="/plant-care-guides" style={{ textDecoration: 'underline' }}>care guides</Link> explain light and watering in more detail, and the <Link to="/contact" style={{ textDecoration: 'underline' }}>nursery team</Link> can help with a specific room.
          </span>
        </div>
      </section>
    </>
  );
};

export default PlantFinder;
