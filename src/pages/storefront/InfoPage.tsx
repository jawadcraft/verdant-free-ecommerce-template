import { Navigate, useLocation } from 'react-router-dom';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { Accordion } from '../../components/ui/Display';
import { shippingPolicy } from '../../config/shipping';
import { paymentMethods } from '../../config/payments';
import { formatPrice } from '../../utils/format';
import { useCatalogStore } from '../../stores/useCatalogStore';

interface InfoSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  faq?: { q: string; a: string }[];
}

interface InfoContent {
  title: string;
  kicker: string;
  description: string;
  sections: InfoSection[];
}

const content: Record<string, InfoContent> = {
  shipping: {
    title: 'Shipping & delivery',
    kicker: 'Practical details',
    description:
      'How living plants travel, where we deliver, and what to expect. These are demo rules and must be confirmed by the business before launch.',
    sections: [
      {
        heading: 'Coverage',
        paragraphs: [
          shippingPolicy.coverage,
          'Live-plant delivery outside the listed cities is not yet confirmed. Large trees and oversized planters are nursery pickup only.',
        ],
      },
      {
        heading: 'Rates & timing',
        bullets: [
          `Standard delivery: ${formatPrice(350)} · 3–5 working days. Complimentary over ${formatPrice(shippingPolicy.freeShippingThreshold)}.`,
          `Express delivery: ${formatPrice(650)} · 1–2 working days.`,
          'Nursery pickup: free, by appointment, ready in 24 hours.',
          'Rates are editable business configuration, not final pricing.',
        ],
      },
      {
        heading: 'Living-plant handling',
        bullets: shippingPolicy.livePlantNotes,
      },
      {
        heading: 'Restrictions',
        bullets: shippingPolicy.restrictions,
      },
    ],
  },
  returns: {
    title: 'Returns & damage support',
    kicker: 'When something is wrong',
    description:
      'Living things are not standard goods. This demo policy outlines a reasonable approach; the business must confirm the final terms.',
    sections: [
      {
        heading: 'Living plants',
        bullets: [
          'Report damage within 48 hours of delivery with photos of the plant, packaging and label.',
          'Healthy living plants are not accepted for change-of-mind returns.',
          'A plant that arrives damaged may be replaced or refunded at the nursery’s discretion.',
        ],
      },
      {
        heading: 'Pots, tools and care products',
        bullets: [
          'Unused items in original packaging can be returned within 7 days of delivery.',
          'Opened soil, fertiliser or sprays cannot be returned for hygiene reasons.',
          'Return shipping is the customer’s responsibility unless the item was faulty.',
        ],
      },
      {
        heading: 'How to start a request',
        paragraphs: [
          'Use Account → Returns to start a demo return request, or contact the nursery with your order reference. In this demo, the request is stored locally and no real pickup is arranged.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy',
    kicker: 'What this demo stores',
    description:
      'This is a frontend demonstration. It stores shopping state in your own browser and sends nothing to a server. A production deployment would need a real privacy policy.',
    sections: [
      {
        heading: 'What is stored locally',
        bullets: [
          'Cart, wishlist, comparison list and recently viewed product ids.',
          'Theme and non-sensitive display preferences.',
          'Demo orders, reviews and admin edits you create.',
          'A demo profile name, email and phone for the mock account.',
        ],
      },
      {
        heading: 'What is never stored',
        bullets: [
          'Passwords or passcodes.',
          'Card numbers or payment credentials.',
          'Access tokens or authentication secrets.',
        ],
      },
      {
        heading: 'Clearing your data',
        paragraphs: [
          'Clearing this site’s browser data resets the demo completely. In production, an account deletion and data-retention policy would apply.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    kicker: 'The short version',
    description:
      'Demo terms for a demonstration storefront. Nothing here constitutes a real commercial offer.',
    sections: [
      {
        heading: 'Demonstration only',
        paragraphs: [
          'VERDANT is a frontend demonstration. Products, prices, stock, delivery rules and testimonials are illustrative. No real order is placed, no payment is processed and no goods are shipped.',
        ],
      },
      {
        heading: 'Plant information',
        paragraphs: [
          'Botanical and care information is provided as general guidance, not as professional horticultural or veterinary advice. Pet-safety status is marked “not verified” where it has not been established. Always check with a qualified professional for serious concerns.',
        ],
      },
      {
        heading: 'Accounts & admin',
        paragraphs: [
          'Authentication is simulated. The admin console is protected by a demo gate only and must not be used for real data. A production deployment requires secure server-side authorization.',
        ],
      },
    ],
  },
  faq: {
    title: 'FAQ',
    kicker: 'Common questions',
    description: 'Quick answers about the collection, delivery and this demo.',
    sections: [
      {
        heading: 'Shopping & plants',
        faq: [
          { q: 'Are these real plants?', a: 'The catalog describes real species and products, but this is a frontend demo: no plants are actually shipped. Product imagery is AI-generated illustration, not a photograph of the exact specimen you would receive.' },
          { q: 'How do I know which plant suits my light?', a: 'Each product lists light, water and care level. Use the Plant Finder to narrow by your room conditions, and read the care guides for detail.' },
          { q: 'Is pet-safety information guaranteed?', a: 'No. We mark “listed pet-safe”, “toxic if chewed”, or “not verified”. Even listed-safe plants can cause stomach upset. Check with your vet.' },
          { q: 'Do plants come with pots?', a: 'Living plants ship in a nursery pot. Decorative pots are sold separately and can be added in the Pots & Planters department.' },
        ],
      },
      {
        heading: 'Orders & delivery',
        faq: [
          { q: 'Where do you deliver?', a: 'Demo coverage is Islamabad, Rawalpindi, Lahore and Karachi. Real live-plant coverage must be confirmed by the business.' },
          { q: 'What payment methods work?', a: `Configured demo methods: ${paymentMethods.filter((m) => m.enabled).map((m) => m.label).join(', ')}. Card payment needs a real provider integration and is disabled.` },
          { q: 'Can I track my order?', a: 'Yes: your demo orders appear under Account → Orders, with a demonstration tracking timeline. Admin can advance the status.' },
          { q: 'What happens if a plant arrives damaged?', a: 'In a real store you would report it within 48 hours with photos. In this demo, use the Returns page in your account.' },
        ],
      },
      {
        heading: 'This website',
        faq: [
          { q: 'Where is my data stored?', a: 'In your browser’s localStorage only. No server is involved. Clearing browser data resets everything.' },
          { q: 'Is the admin dashboard secure?', a: 'No. It is a simulated frontend gate. Production admin access needs server-side authentication and authorization.' },
          { q: 'How do I see the admin?', a: 'Open /admin and use the demo entry. The console supports local product, order, coupon and content management.' },
        ],
      },
    ],
  },
};

const InfoPage = () => {
  const { pathname } = useLocation();
  const slug = pathname.split('/').filter(Boolean)[0];
  const settings = useCatalogStore((s) => s.settings);
  const page = slug ? content[slug] : undefined;

  useSeo({
    title: page ? `${page.title} | VERDANT` : 'Information | VERDANT',
    description: page?.description ?? 'Store information from VERDANT.',
    canonicalPath: `/${slug ?? ''}`,
  });

  if (!page) return <Navigate to="/404" replace />;

  return (
    <>
      <PageIntro
        index={page.kicker}
        title={page.title}
        description={page.description}
        crumbs={[{ label: 'Home', to: '/' }, { label: page.title }]}
      />
      <div className="container" style={{ paddingBottom: 'var(--space-16)' }}>
        <div className="notice notice--demo" style={{ marginBottom: 'var(--space-8)' }}>
          <span>
            Demo content for this frontend build. Policies, contact details and delivery terms are editable placeholders
            and must be reviewed by the business before launch. Support: {settings.supportEmail}.
          </span>
        </div>
        <div className="stack gap-8" style={{ maxWidth: 780 }}>
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="display-sm" style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-3)' }}>{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="muted" style={{ marginBottom: 'var(--space-3)', lineHeight: 1.75 }}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="prose">
                  {section.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
              {section.faq && (
                <Accordion
                  items={section.faq.map((item, i) => ({ id: `${section.heading}-${i}`, title: item.q, content: <p>{item.a}</p> }))}
                />
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
};

export default InfoPage;
