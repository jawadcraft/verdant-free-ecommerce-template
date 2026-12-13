import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

/** Resets scroll on route change inside nested layouts. */
export const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return <Outlet />;
};
