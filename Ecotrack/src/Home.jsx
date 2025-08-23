// src/pages/Home.jsx
import React from 'react';

const Home = () => {
  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Empowering Sustainable Communities in Africa</h1>
          <p>EcoTrack Africa is a digital platform providing real-time energy monitoring, waste management solutions, and green skills training for households, SMEs, and institutions across Sub-Saharan Africa.</p>
          <a href="#dashboard" className="cta-button">Explore Dashboard</a>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Three Pillars of Impact</h2>
            <p>EcoTrack Africa integrates digital innovation, environmental sustainability, and social empowerment</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-laptop-code"></i>
              </div>
              <h3>Digital Enterprise</h3>
              <p>Our platform provides real-time monitoring dashboards for energy and waste management, accessible via web and mobile devices.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Green Enterprise</h3>
              <p>We promote sustainable consumption, recycling initiatives, and climate-smart practices for households and businesses.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-hands-helping"></i>
              </div>
              <h3>Social Enterprise</h3>
              <p>We create livelihood opportunities for youth, women, and persons with disabilities through training and green job placements.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;