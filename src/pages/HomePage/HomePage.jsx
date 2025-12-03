import React from 'react';
import './HomePage.css';
import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';
import Services from '../../components/Services/Services';
import Footer from '../../components/Footer/Footer';
import Contact from "../../components/Contact/Contact";
import About from '../../components/About/About';
import { HashRouter, Routes, Route } from "react-router-dom";
import sample1 from "../../assets/images/sample1.jpg"; // ✅ Correct import


export default function HomePage() {
  return (
    <div className="portfolio10-homepage">
      <Header />
      <Navbar />

      <main className="portfolio10-homepage-main container">
        
        <section className="portfolio10-hero">
          <div className="portfolio10-hero-inner">
            
            <div className="portfolio10-hero-text">
              <h2 className="portfolio10-hero-title">Crafting beautiful interfaces</h2>
              <div className="portfolio10-hero-desc">
                I’m a frontend developer creating responsive, accessible web experiences from idea to pixel-perfect product.
              </div>
              <div className="portfolio10-hero-cta">
                <a className="portfolio10-btn" href="#portfolio">View Work</a>
                <a className="portfolio10-btn outline" href="#contact">Contact</a>
              </div>
            </div>

            <div className="portfolio10-hero-image">
              <img src={sample1} alt="Hero" />  
            </div>

          </div>
        </section>

        <About />
        <Services />

        {/* ✅ Add Contact to center it */}
      
          <Contact />
        

      </main>

      <Footer />
    </div>
  );
}
