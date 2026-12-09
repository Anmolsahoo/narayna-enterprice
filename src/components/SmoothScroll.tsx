import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SmoothScroll: React.FC = () => {
  const location = useLocation();

  // Instant scroll-to-top on route navigation using native compositor scrolling (zero wheel lag)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return null;
};
