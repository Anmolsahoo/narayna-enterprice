import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Sun, Info, FileText } from 'lucide-react';
import './MobileBottomNav.css';

export const MobileBottomNav: React.FC = () => {
  return (
    <nav className="mobile-bottom-bar" aria-label="Mobile Bottom Navigation">
      <NavLink to="/" className={({ isActive }) => `m-nav-item ${isActive ? 'active' : ''}`} end>
        <Home size={20} />
        <span>Home</span>
      </NavLink>

      <NavLink to="/services" className={({ isActive }) => `m-nav-item ${isActive ? 'active' : ''}`}>
        <Sun size={20} />
        <span>Services</span>
      </NavLink>

      <NavLink to="/about" className={({ isActive }) => `m-nav-item ${isActive ? 'active' : ''}`}>
        <Info size={20} />
        <span>About</span>
      </NavLink>

      <NavLink to="/contact" className={({ isActive }) => `m-nav-item ${isActive ? 'active' : ''}`}>
        <FileText size={20} />
        <span>Quote</span>
      </NavLink>
    </nav>
  );
};
