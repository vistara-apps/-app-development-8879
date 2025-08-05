import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, BarChart3, Users, Target, Menu, X } from 'lucide-react';

const Header = ({ isAuthenticated, setIsAuthenticated }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/promotion', label: 'Promotion', icon: Target },
    { path: '/insights', label: 'Insights', icon: BarChart3 },
    { path: '/partnerships', label: 'Partnerships', icon: Users },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo" onClick={closeMobileMenu}>
            <Zap size={24} className="logo-icon" />
            <span className="logo-text">Farcaster Booster</span>
          </Link>
          
          {/* Desktop Navigation */}
          {isAuthenticated && (
            <nav className="nav desktop-nav">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                >
                  <Icon size={16} className="nav-icon" />
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          )}
          
          <div className="header-actions">
            <div className="connect-button-wrapper">
              <ConnectButton />
            </div>
            {!isAuthenticated && (
              <button 
                className="btn connect-farcaster-btn" 
                onClick={() => setIsAuthenticated(true)}
              >
                Connect Farcaster
              </button>
            )}
            
            {/* Mobile Menu Button */}
            {isAuthenticated && (
              <button 
                className="mobile-menu-btn"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isAuthenticated && (
          <nav className={`mobile-nav ${isMobileMenuOpen ? 'mobile-nav-open' : ''}`}>
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`mobile-nav-link ${location.pathname === path ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                <Icon size={20} className="nav-icon" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
