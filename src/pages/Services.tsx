import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Search, Sun } from 'lucide-react';
import { SOLAR_PACKAGES } from '../data/solarData';
import { useQuote } from '../context/QuoteContext';
import { ServiceGallery } from '../components/ServiceGallery';
import './Services.css';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Lighting & Heating', 'Maintenance'] as const;

export const Services: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [query, setQuery] = useState('');
  const { openQuoteDrawer } = useQuote();

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredPackages = useMemo(() => {
    return SOLAR_PACKAGES.filter((pkg) => {
      const catMatch = activeCategory === 'All' || pkg.category === activeCategory;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.idealFor.toLowerCase().includes(q) ||
        pkg.features.some((f) => f.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [activeCategory, query]);

  return (
    <div className="services-page">
      <section className="page-hero-banner">
        <div className="container">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span>Solar Solutions Catalog</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="section-title">
            Complete <span className="text-orange">Solar Systems</span> &amp; Packages
          </h1>
          <p className="section-subtitle">
            Explore turnkey residential rooftops, commercial plants, solar street lights, water heaters, and annual maintenance plans.
          </p>

          <div className="services-search-wrap">
            <Search size={18} className="search-lead-icon" />
            <input
              type="search"
              placeholder="Search solar systems (e.g. 3 kW, Street Light, Water Heater, AMC)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search solar solutions"
            />
          </div>

          <div className="category-pills-row" role="tablist" aria-label="Filter solar categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {/* Downloaded Service Site Showcase Gallery (Primary Visuals on Services Page) */}
          <ServiceGallery compactHeader />

          <div className="packages-section-divider">
            <div className="section-header" style={{ marginBottom: 32 }}>
              <div className="section-eyebrow">
                <span className="eyebrow-line" />
                <span>System Specifications</span>
                <span className="eyebrow-line" />
              </div>
              <h2 className="section-title">
                Compare <span className="text-orange">Solar Packages</span>
              </h2>
            </div>

            {filteredPackages.length === 0 ? (
              <div className="empty-catalog">
                <p>No solar packages matched &ldquo;{query}&rdquo;. Try clearing your search or choosing All.</p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setQuery('');
                    handleCategoryChange('All');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="packages-grid">
                {filteredPackages.map((pkg) => (
                  <article key={pkg.id} className="package-card">
                    <div className="package-body">
                      <div className="package-top-row">
                        <span className="package-cat-pill">
                          <Sun size={13} />
                          <span>{pkg.category}</span>
                        </span>
                        {pkg.badge && <span className="package-badge-inline">{pkg.badge}</span>}
                      </div>
                      <h3>{pkg.name}</h3>
                      <p className="package-ideal">{pkg.idealFor}</p>

                      <div className="package-specs">
                        <div>
                          <span>Capacity</span>
                          <strong>{pkg.capacity}</strong>
                        </div>
                        <div>
                          <span>Savings</span>
                          <strong className="text-green">{pkg.monthlySavings}</strong>
                        </div>
                        <div>
                          <span>Space</span>
                          <strong>{pkg.roofSpace}</strong>
                        </div>
                      </div>

                      <ul className="package-features">
                        {pkg.features.map((feat) => (
                          <li key={feat}>
                            <Check size={15} className="text-green" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        className="btn btn-primary btn-full"
                        onClick={() => openQuoteDrawer(pkg.name)}
                      >
                        <span>Request Quote</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
