import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_HOURS,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_E164,
} from '../data/solarData';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" aria-label="Narayan Enterprises Home">
            <BrandLogo variant="light" />
          </Link>
          <p className="footer-tagline">
            Reliable, cost-effective and sustainable solar energy solutions for homes, businesses and industries.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
            <li><Link to="/services?category=Residential">Rooftop Solar Installation</Link></li>
            <li><Link to="/services?category=Lighting%20%26%20Heating">Solar Street Lighting</Link></li>
            <li><Link to="/services?category=Lighting%20%26%20Heating">Solar Water Heating</Link></li>
            <li><Link to="/services?category=Maintenance">Installation &amp; Maintenance</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Reach Us</h4>
          <ul>
            <li><a href={`tel:+${COMPANY_PHONE_E164}`}>{COMPANY_PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a></li>
            <li>{COMPANY_ADDRESS}</li>
            <li>{COMPANY_HOURS}</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Narayan Enterprises. All rights reserved.</p>
        <p className="footer-credit">
          Designed and Developed by <strong>Oditech Global Pvt. Ltd.</strong>
        </p>
        <p className="footer-green-note">Clean Energy for a Better Tomorrow</p>
      </div>
    </footer>
  );
};
