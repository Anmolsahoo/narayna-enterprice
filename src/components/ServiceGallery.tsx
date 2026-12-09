import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ChevronLeft, ChevronRight, Star, X, ZoomIn } from 'lucide-react';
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
  const [isNearViewport, setIsNearViewport] = useState(true);
  const [order, setOrder] = useState<number[]>(() => SERVICE_GALLERY_PHOTOS.map((_, idx) => idx));

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(0);
  const stepWidthRef = useRef<number>(286);
  const rotatingRef = useRef<boolean>(false);
  const initializedRef = useRef<boolean>(false);

  const { openQuoteDrawer } = useQuote();
  const isCarousel = layout === 'carousel';

  const measureStepWidth = (): number => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 286;
    const first = track.children[0] as HTMLElement;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '22') || 22;
    return first.getBoundingClientRect().width + gap;
  };

  // Synchronize recycled DOM order & GPU transform in the same paint frame
  useLayoutEffect(() => {
    if (!isCarousel) return;
    const track = trackRef.current;
    if (!track) return;

    const step = measureStepWidth();
    stepWidthRef.current = step;

    if (!initializedRef.current) {
      initializedRef.current = true;
      offsetRef.current = 0;
    } else if (rotatingRef.current) {
      offsetRef.current += step;
      rotatingRef.current = false;
    }

    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }, [order, isCarousel]);

  useEffect(() => {
    if (!isCarousel) return;
    const onResize = () => {
      const step = measureStepWidth();
      stepWidthRef.current = step;
      if (offsetRef.current < -step || offsetRef.current > 0) {
        offsetRef.current = 0;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [isCarousel]);

  // Only run marquee RAF while section is near/inside viewport to avoid off-screen CPU/GPU load
  useEffect(() => {
    if (!isCarousel || !sectionRef.current || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsNearViewport(entry.isIntersecting),
      { rootMargin: '250px 0px', threshold: 0 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [isCarousel]);

  // Continuous smooth right-to-left auto-scroll (9 unique items, zero duplicates)
  useEffect(() => {
    if (!isCarousel || isPaused || !isNearViewport || activeIndex !== null) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speedPxPerSec = prefersReduced ? 26 : 58;

    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      const step = stepWidthRef.current;
      if (track && !rotatingRef.current) {
        const nextOffset = offsetRef.current - speedPxPerSec * dt;

        if (nextOffset <= -step) {
          offsetRef.current = nextOffset;
          rotatingRef.current = true;
          setOrder((prev) => [...prev.slice(1), prev[0]]);
        } else {
          offsetRef.current = nextOffset;
          track.style.transform = `translate3d(${nextOffset}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isCarousel, isPaused, isNearViewport, activeIndex]);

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

  const handleMouseEnter = () => {
    if (isCarousel && window.matchMedia('(hover: hover)').matches) {
      setIsPaused(true);
    }
  };

  const handleMouseLeave = () => {
    if (isCarousel && window.matchMedia('(hover: hover)').matches) {
      setIsPaused(false);
    }
  };

  const activePhoto = activeIndex !== null ? SERVICE_GALLERY_PHOTOS[activeIndex] : null;
  const displayIndices = isCarousel ? order : SERVICE_GALLERY_PHOTOS.map((_, idx) => idx);

  const headerBlock = isCarousel ? (
    <div className="container sg-marquee-header-row">
      <div className="sg-marquee-title-group">
        <span className="sg-marquee-eyebrow">
          <Award size={14} />
          <span>Service Highlights</span>
        </span>
        <h2 className="sg-marquee-title">
          Solar <span className="text-orange">Service Site</span> Showcase
        </h2>
        <p className="sg-marquee-sub">
          Explore our PM Surya Ghar subsidy installations, commercial plants, and residential clean-energy solutions.
        </p>
      </div>
      <Link to="/services" className="sg-explore-all-link">
        <span>Explore All</span>
        <ArrowRight size={15} />
      </Link>
    </div>
  ) : (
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
  );

  return (
    <div ref={sectionRef} className={isCarousel ? 'sg-marquee-section' : 'service-gallery-block'}>
      {headerBlock}

      <div
        className={isCarousel ? 'sg-carousel-viewport' : 'sg-grid-container'}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={trackRef} className={isCarousel ? 'sg-carousel-track' : 'sg-grid'}>
          {displayIndices.map((photoIdx) => {
            const item = SERVICE_GALLERY_PHOTOS[photoIdx];
            return (
              <article key={item.id} className={isCarousel ? 'sg-card sg-card-slide' : 'sg-card'}>
                <div className="sg-card-badges">
                  <span className="sg-star-pill">
                    <Star size={12} fill="#F97316" color="#F97316" />
                    <span>{item.rating}</span>
                  </span>
                  <span className="sg-tag-pill">{item.badge}</span>
                </div>

                <button
                  type="button"
                  className="sg-image-btn"
                  onClick={() => setActiveIndex(photoIdx)}
                  aria-label={`View ${item.title} full size`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width={720}
                    height={720}
                    loading={isCarousel ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="sg-zoom-pill">
                    <ZoomIn size={15} />
                    <span>View</span>
                  </span>
                </button>

                <div className="sg-card-footer">
                  <div className="sg-card-meta">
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
            );
          })}
        </div>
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
