import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';

const NotFound = () => {
  useSeo({
    title: 'Page Not Found | VERDANT',
    description: 'The page you were looking for has been repotted somewhere else.',
  });

  return (
    <div className="container notfound">
      <span className="notfound__code" aria-hidden="true">404</span>
      <span className="index-mark"><Leaf size={14} /> A page that did not take root</span>
      <h1 className="display-md">Nothing growing here.</h1>
      <p className="muted" style={{ maxWidth: '44ch' }}>
        The link may be old, the plant may have sold out, or the path was mistyped. The nursery is still open.
      </p>
      <div className="row gap-3 wrap" style={{ justifyContent: 'center' }}>
        <Link to="/" className="btn btn--primary">Back home</Link>
        <Link to="/shop" className="btn btn--outline">Shop the nursery <ArrowRight size={14} /></Link>
        <Link to="/plant-care-guides" className="btn btn--ghost">Care guides</Link>
      </div>
    </div>
  );
};

export default NotFound;
