import React from 'react';
import './AboutPage.css';
import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

export default function AboutPage() {
  return (
    <div className="portfolio10-aboutpage">
      <Header />
      <Navbar />
      <main className="portfolio10-aboutpage-main container">
        <section className="portfolio10-aboutpage-top">
          <h2 className="portfolio10-aboutpage-title">About Me</h2>
          <div className="portfolio10-aboutpage-desc">
            I’m a frontend developer specializing in building responsive and accessible interfaces. I focus on clean code, performance, and delightful UX.
          </div>
        </section>

        <section className="portfolio10-aboutpage-details">
          <div className="portfolio10-about-grid">
            <div className="portfolio10-about-card">
              <h3 className="portfolio10-about-card-title">Experience</h3>
              <div className="portfolio10-about-card-desc">3+ years building production React apps and component libraries.</div>
            </div>

            <div className="portfolio10-about-card">
              <h3 className="portfolio10-about-card-title">Skills</h3>
              <div className="portfolio10-about-card-desc">React, JavaScript (ES6+), HTML5, CSS3, Responsive Design, Git.</div>
            </div>

            <div className="portfolio10-about-card">
              <h3 className="portfolio10-about-card-title">Education</h3>
              <div className="portfolio10-about-card-desc">B.Tech in Computer Science (or update with your info).</div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
