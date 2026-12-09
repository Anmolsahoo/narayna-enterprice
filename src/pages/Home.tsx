import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Droplet,
  Home as HomeIcon,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Sun,
  Users,
  Wrench,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { CORE_SERVICES, SolarService } from '../data/solarData';
import { useQuote } from '../context/QuoteContext';
import { ServiceGallery } from '../components/ServiceGallery';
import './Home.css';

const ServiceIcon: React.FC<{ name: SolarService['iconName'] }> = ({ name }) => {
  switch (name) {
    case 'home':
      return <HomeIcon size={21} />;
    case 'lightbulb':
      return <Lightbulb size={21} />;
    case 'droplet':
      return <Droplet size={21} />;
    case 'wrench':
      return <Wrench size={21} />;
  }
};

export const Home: React.FC = () => {
  const { openQuoteDrawer, estimatedBill, setEstimatedBill } = useQuote();
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 992px)').matches : true
  );
  const benefitsRef = useRef<HTMLDivElement>(null);
  const tiltRafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  // GPU-only subtle 3D parallax tilt on desktop hero benefit cards (matches Sabooz pattern)
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = benefitsRef.current;
    if (!el || window.innerWidth < 992) return;
    const { clientX, clientY } = e;
    if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left - rect.width / 2;
      const y = clientY - rect.top - rect.height / 2;
      const rx = -(y / Math.max(rect.height, 1)) * 6;
      const ry = (x / Math.max(rect.width, 1)) * 6;
      el.style.transition = 'transform 0.14s ease-out';
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  };

  const handleHeroMouseLeave = () => {
    if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    if (benefitsRef.current) {
      benefitsRef.current.style.transition = 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
      benefitsRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const recommendedKw = Math.max(1, Math.round((estimatedBill / 1200) * 2) / 2);
  const monthlySave = Math.round(estimatedBill * 0.9);
  const annualSave = monthlySave * 12;
  const roofSqFt = Math.round(recommendedKw * 80);

  return (
    <div className="home-page">
      {/* ================= HERO SECTION ================= */}
      <section className="hero-section" id="home">
        <div
          className="hero-visual-stage"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
        >
          {isDesktop && (
            <div className="hero-bg-wrap" aria-hidden="true">
              <img
                src="/images/hero-solar-house.webp"
                alt=""
                className="hero-bg-image"
                width={1440}
                height={810}
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-sky-overlay" />
              <div className="hero-sun-glow" />
            </div>
          )}

          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <Leaf size={15} className="hero-badge-leaf" />
                <span>Clean Energy for a Better Tomorrow</span>
              </div>

              <h1 className="hero-title">
                Powering Your World
                <br />
                with <span className="text-orange">Solar Energy</span>
              </h1>

              <p className="hero-description">
                Narayan Enterprises provides reliable, cost-effective and sustainable solar solutions for homes, businesses and industries.
              </p>

              <div className="hero-cta-group">
                <Link to="/services" className="btn btn-primary btn-lg">
                  <span>Our Services</span>
                  <ArrowRight size={18} />
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-green btn-lg"
                  onClick={() => openQuoteDrawer('Rooftop Solar Installation')}
                >
                  <Calendar size={18} />
                  <span>Get a Free Quote</span>
                </button>
              </div>
            </div>

            {/* Mobile-only dedicated hero house frame (matches mobile mockup) */}
            {!isDesktop && (
              <div className="hero-mobile-photo">
                <img
                  src="/images/hero-solar-house-mobile.webp"
                  alt="Modern solar-powered home installed by Narayan Enterprises"
                  width={720}
                  height={405}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            )}
          </div>

          {/* Sweeping Orange & Green Curved Wave Divider */}
          <div className="hero-wave-divider" aria-hidden="true">
            <svg viewBox="0 0 1440 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,44 C260,128 520,136 860,92 C1120,58 1310,16 1440,8 L1440,160 L0,160 Z" fill="#F97316" />
              <path d="M0,78 C320,148 640,144 980,96 C1190,66 1340,38 1440,24 L1440,160 L0,160 Z" fill="#2E8B32" />
              <path d="M0,108 C350,154 710,148 1060,104 C1240,80 1365,62 1440,52 L1440,160 L0,160 Z" fill="#FFFFFF" />
            </svg>
          </div>

          {/* Floating Benefit Cards */}
          <div className="container hero-benefits-container">
            <div className="benefit-cards-row" ref={benefitsRef}>
              <div className="benefit-card">
                <div className="benefit-icon benefit-icon-amber" aria-hidden="true">
                  <Zap size={24} fill="currentColor" />
                </div>
                <span className="benefit-label">
                  Save
                  <br />
                  Electricity
                </span>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon benefit-icon-green" aria-hidden="true">
                  <Leaf size={24} fill="currentColor" />
                </div>
                <span className="benefit-label">
                  Go
                  <br />
                  Green
                </span>
              </div>

              <div className="benefit-card">
                <div className="benefit-icon benefit-icon-gold" aria-hidden="true">
                  <Sun size={24} />
                </div>
                <span className="benefit-label">
                  Long-term
                  <br />
                  Savings
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= STATS BAR ================= */}
        <div className="container stats-wrapper">
          <div className="stats-bar" aria-label="Company achievements">
            <div className="stat-item">
              <div className="stat-icon stat-icon-orange" aria-hidden="true">
                <Users size={25} />
              </div>
              <div className="stat-text">
                <strong className="stat-value">500+</strong>
                <span className="stat-label">Happy Customers</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon stat-icon-green" aria-hidden="true">
                <Sun size={25} />
              </div>
              <div className="stat-text">
                <strong className="stat-value">1 MW+</strong>
                <span className="stat-label">Solar Installed</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon stat-icon-orange" aria-hidden="true">
                <ShieldCheck size={25} />
              </div>
              <div className="stat-text">
                <strong className="stat-value">99%</strong>
                <span className="stat-label">System Uptime</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon stat-icon-gold" aria-hidden="true">
                <Calendar size={25} />
              </div>
              <div className="stat-text">
                <strong className="stat-value">5+ Years</strong>
                <span className="stat-label">Of Trusted Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR SERVICES SECTION ================= */}
      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span>Our Services</span>
              <span className="eyebrow-line" />
            </div>
            <h2 className="section-title">
              Complete <span className="text-orange">Solar Solutions</span> for You
            </h2>
            <p className="section-subtitle">
              From consultation to installation and maintenance, we provide end-to-end solar services for residential, commercial and industrial needs.
            </p>
          </div>

          <div className="services-grid">
            {CORE_SERVICES.map((service) => (
              <article className="service-card" key={service.id}>
                <div className="service-media">
                  <img
                    src={service.image}
                    alt={service.title}
                    width={720}
                    height={405}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div
                  className={`service-icon-badge ${
                    service.badgeColor === 'green' ? 'badge-green' : 'badge-orange'
                  }`}
                  aria-hidden="true"
                >
                  <ServiceIcon name={service.iconName} />
                </div>
                <div className="service-body">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.shortDesc}</p>
                </div>
                <div className="service-footer">
                  <button
                    type="button"
                    className="service-arrow-btn"
                    aria-label={`Request quote for ${service.title}`}
                    onClick={() => openQuoteDrawer(service.title)}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="services-more-wrap">
            <Link to="/services" className="btn btn-outline-green btn-lg">
              <span>Explore All Packages &amp; Specs</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FULL-BLEED SABOOZ-STYLE SOLAR SHOWCASE MARQUEE ================= */}
      <ServiceGallery layout="carousel" />

      {/* ================= INTERACTIVE SAVINGS ESTIMATOR & WHY US ================= */}
      <section className="about-preview-section section-padding">
        <div className="container about-preview-grid">
          <div className="about-preview-copy">
            <div className="section-eyebrow section-eyebrow-left">
              <span className="eyebrow-line" />
              <span>Why Narayan Enterprises</span>
              <span className="eyebrow-line" />
            </div>
            <h2 className="section-title text-left">
              Engineered for <span className="text-orange">Maximum Savings</span> &amp; Reliability
            </h2>
            <p className="about-preview-lead">
              We combine Tier-1 Mono-PERC &amp; TOPCon panels with hassle-free net metering, subsidy assistance, and 25-year linear performance assurance.
            </p>

            <ul className="preview-highlights">
              <li>
                <CheckCircle2 size={19} className="text-green" />
                <span>PM Surya Ghar subsidy &amp; DISCOM paperwork handled end-to-end</span>
              </li>
              <li>
                <CheckCircle2 size={19} className="text-green" />
                <span>Hot-dip galvanized wind-tested rooftop structures</span>
              </li>
              <li>
                <CheckCircle2 size={19} className="text-green" />
                <span>Real-time Wi-Fi inverter monitoring &amp; proactive AMC care</span>
              </li>
            </ul>

            <div className="process-strip">
              <div className="process-step">
                <span className="step-num">01</span>
                <span className="step-name">Site Survey</span>
              </div>
              <div className="process-step">
                <span className="step-num">02</span>
                <span className="step-name">Custom Design</span>
              </div>
              <div className="process-step">
                <span className="step-num">03</span>
                <span className="step-name">Installation</span>
              </div>
              <div className="process-step">
                <span className="step-num">04</span>
                <span className="step-name">Net Metering</span>
              </div>
            </div>
          </div>

          <div className="estimator-card">
            <span className="estimator-pill">Interactive Calculator</span>
            <h3>Estimate Your Solar Savings</h3>
            <p>Slide your average monthly electricity bill to calculate ideal system size.</p>

            <div className="estimator-control">
              <div className="estimator-label-row">
                <label htmlFor="homeBillSlider">Monthly Electricity Bill</label>
                <strong className="bill-amount">₹{estimatedBill.toLocaleString('en-IN')}</strong>
              </div>
              <input
                id="homeBillSlider"
                type="range"
                min={1500}
                max={50000}
                step={500}
                value={estimatedBill}
                onChange={(e) => setEstimatedBill(Number(e.target.value))}
                className="bill-slider"
              />
              <div className="slider-scale">
                <span>₹1,500</span>
                <span>₹25,000</span>
                <span>₹50,000</span>
              </div>
            </div>

            <div className="estimator-results">
              <div className="result-box">
                <span className="result-label">Recommended System</span>
                <strong className="result-value text-orange">{recommendedKw} kW</strong>
              </div>
              <div className="result-box">
                <span className="result-label">Est. Monthly Savings</span>
                <strong className="result-value text-green">₹{monthlySave.toLocaleString('en-IN')}</strong>
              </div>
              <div className="result-box">
                <span className="result-label">Est. Annual Savings</span>
                <strong className="result-value">₹{annualSave.toLocaleString('en-IN')}</strong>
              </div>
              <div className="result-box">
                <span className="result-label">Roof Area Needed</span>
                <strong className="result-value">{roofSqFt.toLocaleString('en-IN')} sq.ft</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-full btn-lg"
              onClick={() => openQuoteDrawer('Rooftop Solar Installation')}
            >
              <span>Get Exact {recommendedKw} kW Quote</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
