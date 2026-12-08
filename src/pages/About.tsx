import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ShieldCheck, Sun, Users, ArrowRight } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';
import './About.css';

export const About: React.FC = () => {
  const { openQuoteDrawer } = useQuote();

  return (
    <div className="about-page">
      <section className="page-hero-banner">
        <div className="container">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span>About Narayan Enterprises</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="section-title">
            Trusted Solar Partner for <span className="text-orange">Clean Energy</span>
          </h1>
          <p className="section-subtitle">
            Delivering 1 MW+ of dependable rooftop and commercial solar installations with 500+ satisfied customers and 99% uptime.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container about-story-grid">
          <div className="about-photo-frame">
            <img
              src="/images/service-maintenance.webp"
              alt="Narayan Enterprises solar installation technician"
              width={720}
              height={405}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about-story-text">
            <h2>Why Families &amp; Industries Trust Us</h2>
            <p>
              Narayan Enterprises was built on a straightforward promise: make clean solar energy reliable, affordable, and stress-free. From initial roof shadow analysis to DISCOM net-metering and post-installation maintenance, our engineering team stands behind every watt generated.
            </p>

            <div className="about-feature-cards">
              <div className="about-mini-card">
                <Users size={22} className="text-orange" />
                <div>
                  <strong>500+ Customers</strong>
                  <span>Homes, schools, offices &amp; factories</span>
                </div>
              </div>
              <div className="about-mini-card">
                <Sun size={22} className="text-green" />
                <div>
                  <strong>1 MW+ Installed</strong>
                  <span>High-yield PV &amp; thermal systems</span>
                </div>
              </div>
              <div className="about-mini-card">
                <ShieldCheck size={22} className="text-orange" />
                <div>
                  <strong>99% System Uptime</strong>
                  <span>Proactive AMC &amp; diagnostics</span>
                </div>
              </div>
              <div className="about-mini-card">
                <Award size={22} className="text-green" />
                <div>
                  <strong>5+ Years Experience</strong>
                  <span>Certified electrical workmanship</span>
                </div>
              </div>
            </div>

            <ul className="about-check-list">
              <li>
                <CheckCircle2 size={18} className="text-green" />
                <span>ALMM &amp; BIS certified Tier-1 solar panels and inverters</span>
              </li>
              <li>
                <CheckCircle2 size={18} className="text-green" />
                <span>Zero hidden costs with transparent kW-by-kW quotation</span>
              </li>
              <li>
                <CheckCircle2 size={18} className="text-green" />
                <span>Dedicated after-sales support &amp; warranty claim assistance</span>
              </li>
            </ul>

            <div className="about-cta-row">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => openQuoteDrawer('Rooftop Solar Installation')}
              >
                <span>Schedule Free Site Visit</span>
                <ArrowRight size={17} />
              </button>
              <Link to="/services" className="btn btn-outline-green btn-lg">
                <span>View Solar Packages</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
