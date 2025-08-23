// src/components/Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <i className="fas fa-leaf" style={{color: "#2E8B57", fontSize: "28px"}}></i>
          <span className="logo-text">EcoTrack Africa</span>
        </div>
        <nav>
          <ul id="nav-menu" className={menuOpen ? 'show' : ''}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/solution">Our Solution</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/get-involved">Get Involved</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            {user ? (
              <li>
                <button onClick={onLogout} className="nav-button">Logout</button>
              </li>
            ) : (
              <li><Link to="/login" className="nav-button">Login</Link></li>
            )}
          </ul>
          <div className="mobile-menu-btn" id="mobile-menu-toggle" onClick={toggleMenu}>
            <i className="fas fa-bars"></i>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;