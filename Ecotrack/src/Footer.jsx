// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>EcoTrack Africa</h3>
            <p>A digital green social enterprise empowering sustainable communities across Africa through innovation and inclusion.</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          
          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/solution">Our Solution</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/get-involved">Get Involved</Link>
          </div>
          
          <div className="footer-column">
            <h3>Contact Us</h3>
            <p><i className="fas fa-map-marker-alt"></i> 123 Green Avenue, Nairobi, Kenya</p>
            <p><i className="fas fa-phone"></i> +254 700 123 456</p>
            <p><i className="fas fa-envelope"></i> info@ecotrack-africa.org</p>
          </div>
          
          <div className="footer-column">
            <h3>Newsletter</h3>
            <p>Subscribe to our newsletter to receive updates on our programs and impact.</p>
            <form>
              <input type="email" placeholder="Your Email Address" style={{padding: "10px", width: "100%", marginBottom: "10px", borderRadius: "5px", border: "none"}} />
              <button type="submit" className="cta-button" style={{width: "100%", padding: "10px"}}>Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; 2023 EcoTrack Africa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;