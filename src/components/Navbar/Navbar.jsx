import React, { useState } from 'react';
import './Navbar.css';

/**
 * Simple responsive navbar - minimal JS
 * Links anchor to sections already available on Home page
 */

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="portfolio10-navbar container" role="navigation" aria-label="Main navigation">
      <div className="portfolio10-navbar-inner">
        <div className="portfolio10-navbar-left">
          <a href="/" className="portfolio10-navbar-logo">Jane</a>
        </div>

        <button
          className="portfolio10-navbar-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <div className={`portfolio10-navbar-links ${open ? 'open' : ''}`}>
          <a href="#about" className="portfolio10-navbar-link">About</a>
          <a href="#portfolio" className="portfolio10-navbar-link">Work</a>
          <a href="#services" className="portfolio10-navbar-link">Services</a>
          <a href="#contact" className="portfolio10-navbar-link portfolio10-cta">Contact</a>
        </div>
      </div>
    </nav>
  );
}
