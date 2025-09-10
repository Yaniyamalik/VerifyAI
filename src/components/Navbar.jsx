import React, { useState } from 'react';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <header className="header container">
      <div className="logo">
        <img src="/api/placeholder/120/40" alt="VERIFAI Logo"/>
      </div>

      {/* Hamburger menu (mobile) */}
      <button 
        className="menu-toggle" 
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        <div className="hamburger"></div>
      </button>

      {/* Navigation */}
      <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <a href="#">Home</a>
        <a href="#">Verify Certificates</a>
        <a href="#">Contact</a>

        <div className="nav-item-dropdown">
          <span onClick={toggleDropdown}>About</span>
          <div className={`dropdown-menu ${isDropdownOpen ? 'active' : ''}`}>
            <a href="#">Our Mission</a>
            <a href="#">Team</a>
            <a href="#">Partners</a>
          </div>
        </div>

        {/* Mobile buttons inside nav */}
        <a href="#" className="btn btn-outline mobile-btn">Admin Log In</a>
        <a href="#" className="btn btn-solid mobile-btn">Institute Login</a>
      </nav>

      {/* Desktop buttons */}
      <div className="header-buttons desktop-only">
        <a href="#" className="btn btn-outline">Admin Log In</a>
        <a href="#" className="btn btn-solid">Institute Login</a>
      </div>
    </header>
  );
};