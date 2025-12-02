import React from 'react';
import './Services.css';

export default function Services() {
  const services = [
    { id: 1, title: 'UI Development', desc: 'Pixel-perfect UI using React and modern CSS.' },
    { id: 2, title: 'Responsive Design', desc: 'Layouts that work on every screen size.' },
    { id: 3, title: 'Performance', desc: 'Bundle optimization, lazy loading and code-splitting.' }
  ];

  return (
    <section id="services" className="portfolio10-services container">
      <h2 className="portfolio10-services-title">Services</h2>
      <div className="portfolio10-services-grid">
        {services.map(s => (
          <article key={s.id} className="portfolio10-service-card">
            <h3 className="portfolio10-service-title">{s.title}</h3>
            <div className="portfolio10-service-desc">{s.desc}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
