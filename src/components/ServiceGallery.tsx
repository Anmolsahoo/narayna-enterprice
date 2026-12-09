import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { SERVICE_GALLERY_PHOTOS } from '../data/solarData';
import { useQuote } from '../context/QuoteContext';
import './ServiceGallery.css';

interface ServiceGalleryProps {
  compactHeader?: boolean;
  layout?: 'grid' | 'carousel';
}

export const ServiceGallery: React.FC<ServiceGalleryProps> = ({
  compactHeader = false,
  layout = 'grid',
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef<1 | -1>(1);
  const posRef = useRef<number>(0);
  const pauseUntilRef = useRef<number>(0);
  const { openQuoteDrawer } = useQuote();

  const isCarousel = layout === 'carousel';

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % SERVICE_GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + SERVICE_GALLERY_PHOTOS.length) % SERVICE_GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  // Only animate auto-scroll when carousel is in viewport
  useEffect(() => {
    if (!isCarousel || !trackRef.current || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(trackRef.current);
    return () => obs.disconnect();
  }, [isCarousel]);

  // Smooth continuous auto-scroll (0 <-> maxScroll) with ZERO duplicate photos
  useEffect(() => {
    if (!isCarousel || isPaused || !isVisible || activeIndex !== null) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const el = trackRef.current;
    if (!el) return;

    posRef.current = el.scrollLeft;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 4 && now >= pauseUntilRef.current) {
        const speedPxPerSec = 58;
        posRef.current += directionRef.current * speedPxPerSec * dt;

        if (posRef.current >= maxScroll) {
          posRef.current = maxScroll;
          directionRef.current = -1;
          pauseUntilRef.current = now + 900;
        } else if (posRef.current <= 0) {
          posRef.current = 0;
          directionRef.current = 1;
          pauseUntilRef.current = now + 900;
        }

        el.scrollLeft = posRef.current;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isCarousel, isPaused, isVisible, activeIndex]);

  const scrollByButton = (dir: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(360, Math.round(el.clientWidth * 0.85));
    const maxScroll = el.scrollWidth - el.clientWidth;
    const next =
      dir === 'right'
        ? Math.min(maxScroll, el.scrollLeft + step)
        : Math.max(0, el.scrollLeft - step);
    posRef.current = next;
    pauseUntilRef.current = performance.now() + 2000;
    el.scrollTo({ left: next, behavior: 'smooth' });
  };

  const activePhoto = activeIndex !== null ? SERVICE_GALLERY_PHOTOS[activeIndex] : null;

  return (
    <div className="service-gallery-block">
      <div className={compactHeader ? 'sg-header sg-header-compact' : 'section-header'}>
        <div className="section-eyebrow">
          <span className="eyebrow-line" />
          <span>Service Highlights</span>
          <span className="eyebrow-line" />
        </div>
        <h2 className="section-title">
          Solar <span className="text-orange">Service Site</span> Showcase
        </h2>
        <p className="section-subtitle">
          Explore our PM Surya Ghar subsidy plans, rooftop solar installations, and residential clean-energy solutions.
        </p>
      </div>

      {isCarousel && (
        <div className="sg-carousel-controls">
          <span className="sg-scroll-hint">Auto-scrolling showcase &bull; Tap any poster to view</span>
          <div className="sg-nav-buttons">
            <button
              type="button"
              className="sg-nav-btn"
              onClick={() => scrollByButton('left')}
              aria-label="Scroll service posters left"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="sg-nav-btn"
              onClick={() => scrollByButton('right')}
              aria-label="Scroll service posters right"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      )}

      <div
        ref={trackRef}
        className={isCarousel ? 'sg-carousel-track' : 'sg-grid'}
        onMouseEnter={() => isCarousel && setIsPaused(true)}
        onMouseLeave={() => isCarousel && setIsPaused(false)}
        onTouchStart={() => isCarousel && setIsPaused(true)}
        onTouchEnd={() => isCarousel && setIsPaused(false)}
      >
        {SERVICE_GALLERY_PHOTOS.map((item, idx) => (
          <article key={item.id} className={isCarousel ? 'sg-card sg-card-slide' : 'sg-card'}>
            <button
              type="button"
              className="sg-image-btn"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${item.title} full size`}
            >
              <img
                src={item.image}
                alt={item.title}
                width={820}
                height={820}
                loading={isCarousel ? 'eager' : 'lazy'}
                decoding="async"
              />
              <span className="sg-zoom-pill">
                <ZoomIn size={15} />
                <span>View</span>
              </span>
            </button>

            <div className="sg-card-footer">
              <div>
                <h3 className="sg-card-title">{item.title}</h3>
                <p className="sg-card-sub">{item.subtitle}</p>
              </div>
              <button
                type="button"
                className="service-arrow-btn"
                aria-label={`Get quote for ${item.title}`}
                onClick={() => openQuoteDrawer(item.serviceTarget)}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {activePhoto && (
        <div
          className="sg-lightbox"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="sg-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sg-lb-close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="sg-lb-nav sg-lb-prev"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev === null ? 0 : (prev - 1 + SERVICE_GALLERY_PHOTOS.length) % SERVICE_GALLERY_PHOTOS.length)
                )
              }
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} />
            </button>

            <img src={activePhoto.image} alt={activePhoto.title} className="sg-lb-img" />

            <button
              type="button"
              className="sg-lb-nav sg-lb-next"
              onClick={() =>
                setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % SERVICE_GALLERY_PHOTOS.length))
              }
              aria-label="Next photo"
            >
              <ChevronRight size={22} />
            </button>

            <div className="sg-lb-caption">
              <div>
                <strong>{activePhoto.title}</strong>
                <span>{activePhoto.subtitle}</span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const target = activePhoto.serviceTarget;
                  setActiveIndex(null);
                  openQuoteDrawer(target);
                }}
              >
                <span>Get a Quote</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
