import { useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Leaf, Plus } from 'lucide-react';
import { cn } from '../../utils/format';
import { asset } from '../../utils/asset';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
}

/** Image with a graceful botanical fallback so a missing file never renders a broken icon. */
export const SmartImage = ({ src, alt, className, style, eager }: SmartImageProps) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={className}
        style={{
          display: 'grid',
          placeItems: 'center',
          background: 'var(--image-bg)',
          color: 'var(--muted)',
          minHeight: 120,
          ...style,
        }}
        role="img"
        aria-label={alt}
      >
        <Leaf size={28} strokeWidth={1.2} />
      </div>
    );
  }
  return (
    <img
      src={asset(src)}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
};

interface SectionHeadingProps {
  index?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export const SectionHeading = ({ index, title, description, action }: SectionHeadingProps) => (
  <div className="section-head">
    <div className="section-head__meta">
      {index && <span className="section-head__index">{index}</span>}
      <h2 className="section-head__title">{title}</h2>
      {description && <p className="muted small" style={{ maxWidth: '56ch' }}>{description}</p>}
    </div>
    {action}
  </div>
);

export interface Crumb {
  label: string;
  to?: string;
}

export const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
  <nav className="breadcrumbs" aria-label="Breadcrumb">
    {items.map((item, i) => (
      <span key={`${item.label}-${i}`} className="row gap-2">
        {i > 0 && <span className="breadcrumbs__sep" aria-hidden="true">/</span>}
        {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
      </span>
    ))}
  </nav>
);

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export const Pagination = ({ page, totalPages, onChange }: PaginationProps) => {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );
  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="pagination__btn" onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page">
        <ChevronLeft size={16} />
      </button>
      {pages.map((p, index) => (
        <span key={p} className="row gap-2">
          {index > 0 && p - pages[index - 1] > 1 && <span className="muted tiny">…</span>}
          <button
            className="pagination__btn"
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        </span>
      ))}
      <button className="pagination__btn" onClick={() => onChange(page + 1)} disabled={page >= totalPages} aria-label="Next page">
        <ChevronRight size={16} />
      </button>
    </nav>
  );
};

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export const Accordion = ({ items, defaultOpen }: { items: AccordionItem[]; defaultOpen?: string }) => {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  return (
    <div className="accordion">
      {items.map((item) => {
        const expanded = open === item.id;
        return (
          <div className="accordion__item" key={item.id}>
            <button
              className="accordion__trigger"
              aria-expanded={expanded}
              aria-controls={`acc-${item.id}`}
              onClick={() => setOpen(expanded ? null : item.id)}
            >
              {item.title}
              <Plus size={17} strokeWidth={1.5} />
            </button>
            {expanded && (
              <div className="accordion__panel" id={`acc-${item.id}`} role="region">
                <div className="accordion__content">{item.content}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const EmptyState = ({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}) => (
  <div className="empty-state">
    {icon ?? <Leaf size={30} strokeWidth={1.2} />}
    <h3>{title}</h3>
    <p>{description}</p>
    {action}
  </div>
);

export const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    delivered: 'badge--success',
    processing: 'badge--info',
    placed: 'badge--warning',
    packed: 'badge--warning',
    dispatched: 'badge--info',
    cancelled: 'badge--danger',
    'return-requested': 'badge--warning',
    approved: 'badge--success',
    pending: 'badge--warning',
    rejected: 'badge--danger',
    active: 'badge--success',
    draft: 'badge--muted',
    archived: 'badge--muted',
    published: 'badge--success',
  };
  return <span className={cn('badge', map[status] ?? 'badge--muted')}>{status.replace('-', ' ')}</span>;
};
