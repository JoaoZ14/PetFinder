import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getAlertsNaoLidas } from '../data/mockData';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const unreadAlertsCount = getAlertsNaoLidas().length;

  return (
    <header className="modern-header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo-section">
          <Link to="/" className="logo-link">
            <div className="logo-container">
              <img src="/img/3-Photoroom.png" alt="PetFinder" className="logo" />
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>
          <Link 
            to="/busca" 
            className={`nav-link ${isActive('/busca') ? 'active' : ''}`}
          >
            <i className="fas fa-search"></i>
            <span>Busca</span>
          </Link>
          <Link 
            to="/cadastro" 
            className={`nav-link ${isActive('/cadastro') ? 'active' : ''}`}
          >
            <i className="fas fa-plus-circle"></i>
            <span>Cadastro</span>
          </Link>
          <Link 
            to="/alertas" 
            className={`nav-link ${isActive('/alertas') ? 'active' : ''}`}
          >
            <i className="fas fa-bell"></i>
            <span>Alertas</span>
          </Link>
        </nav>

        {/* User Actions */}
        <div className="user-actions">
          <Link to="/login" className="btn-login-header">
            <i className="fas fa-sign-in-alt"></i>
            Entrar
          </Link>
          <Link to="/registro" className="btn-register-header">
            <i className="fas fa-user-plus"></i>
            Cadastrar
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <Link 
          to="/" 
          className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className="fas fa-home"></i>
          <span>Home</span>
        </Link>
        <Link 
          to="/busca" 
          className={`mobile-nav-link ${isActive('/busca') ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className="fas fa-search"></i>
          <span>Busca</span>
        </Link>
        <Link 
          to="/cadastro" 
          className={`mobile-nav-link ${isActive('/cadastro') ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className="fas fa-plus-circle"></i>
          <span>Cadastro</span>
        </Link>
        <Link 
          to="/alertas" 
          className={`mobile-nav-link ${isActive('/alertas') ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className="fas fa-bell"></i>
          <span>Alertas</span>
        </Link>
        <Link 
          to="/login" 
          className={`mobile-nav-link ${isActive('/login') ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className="fas fa-sign-in-alt"></i>
          <span>Entrar</span>
        </Link>
        <Link 
          to="/registro" 
          className={`mobile-nav-link ${isActive('/registro') ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i className="fas fa-user-plus"></i>
          <span>Cadastrar</span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;
