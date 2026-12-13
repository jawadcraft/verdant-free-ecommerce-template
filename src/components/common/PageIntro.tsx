import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '../ui/Display';
import { SmartImage } from '../ui/Display';

interface PageIntroProps {
  index?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  actions?: ReactNode;
  children?: ReactNode;
}

export const PageIntro = ({ index, title, description, image, imageAlt, crumbs, actions, children }: PageIntroProps) => (
  <section className="page-hero container">
    {crumbs && <Breadcrumbs items={crumbs} />}
    <div className="page-hero__grid" style={{ marginTop: crumbs ? 'var(--space-5)' : 0 }}>
      <div>
        {index && <span className="index-mark">{index}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {description && <p className="page-hero__desc">{description}</p>}
        {actions && <div className="row gap-3 wrap" style={{ marginTop: 'var(--space-5)' }}>{actions}</div>}
        {children}
      </div>
      {image && (
        <div className="page-hero__media">
          <SmartImage src={image} alt={imageAlt ?? ''} eager />
        </div>
      )}
    </div>
  </section>
);
