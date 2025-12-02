import React from 'react'
import './Header.css'

export default function Header(){
  return (
    <header className="portfolio10-header">
      <div className="portfolio10-header-inner container">
        <div className="portfolio10-brand">
          <h1 className="portfolio10-brand-title">Jane Doe</h1> {/* main heading in <h1> */}
          <div className="portfolio10-brand-sub">Frontend Developer</div>
        </div>
        <nav className="portfolio10-nav">
          <a className="portfolio10-nav-link" href="#services">Services</a>
          <a className="portfolio10-nav-link" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}
