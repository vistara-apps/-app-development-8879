import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, BarChart3, Users, Target } from 'lucide-react';

const Header = ({ isAuthenticated, setIsAuthenticated }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/promotion', label: 'Promotion', icon: Target },
    { path: '/insights', label: 'Insights', icon: BarChart3 },
    { path: '/partnerships', label: 'Partnerships', icon: Users },
  ];

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <Zap size={24} style={{ display: 'inline', marginRight: '8px' }} />
            Farcaster Booster
          </Link>
          
          {isAuthenticated && (
            <nav className="nav">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                >
                  <Icon size={16} style={{ display: 'inline', marginRight: '4px' }} />
                  {label}
                </Link>
              ))}
            </nav>
          )}
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <ConnectButton />
            {!isAuthenticated && (
              <button 
                className="btn" 
                onClick={() => setIsAuthenticated(true)}
              >
                Connect Farcaster
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;