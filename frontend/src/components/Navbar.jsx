import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Terminal, Menu, X, LogOut, Compass, LayoutDashboard, Link2, User, Award } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = user
    ? [
        { path: '/explore', label: 'Explore Directory', icon: Compass },
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/connect', label: 'Connect Integrations', icon: Link2 },
        { path: '/edit-profile', label: 'Edit Profile', icon: User }
      ]
    : [
        { path: '/explore', label: 'Explore Directory', icon: Compass }
      ];

  return (
    <nav className="glass-nav" style={{ padding: '16px 0', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.4rem' }}>
          <Terminal size={24} style={{ color: 'hsl(var(--primary))' }} />
          <span style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.025em' }}>
            Dev<span className="text-gradient-emerald-blue">Connect</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px', '@media (maxWidth: 768px)': { display: 'none' } }} className="desktop-menu">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: active ? 'hsl(var(--primary))' : 'hsl(var(--text-secondary))',
                  transition: 'color 0.2s ease'
                }}
                className="nav-item-link"
              >
                <Icon size={16} />
                <span>{link.label}</span>
              </Link>
            );
          })}

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '1px solid var(--border-light)', paddingLeft: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img
                  src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`}
                  alt="avatar"
                  style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)' }}
                />
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>
                  {user.username}
                </span>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'hsl(var(--text-secondary))',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px',
                  transition: 'color 0.2s ease'
                }}
                title="Sign Out"
                onMouseEnter={(e) => e.currentTarget.style.color = 'hsl(var(--status-danger))'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'hsl(var(--text-secondary))'}
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'hsl(var(--text-primary))',
            cursor: 'pointer',
            display: 'none' // will show via responsive CSS hacks or standard style overrides in main layout
          }}
          className="mobile-menu-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* CSS overrides for responsive show/hide */}
      <style>{`
        .desktop-menu {
          display: flex !important;
        }
        .mobile-menu-toggle {
          display: none !important;
        }
        .mobile-drawer {
          display: none;
        }
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
          .mobile-drawer {
            display: ${isOpen ? 'block' : 'none'};
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(9, 13, 22, 0.95);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid var(--border-light);
            padding: 20px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.5);
          }
        }
        .nav-item-link:hover {
          color: hsl(var(--primary)) !important;
        }
      `}</style>

      {/* Mobile Drawer */}
      <div className="mobile-drawer">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  background: active ? 'rgba(16, 185, 129, 0.08)' : 'transparent',
                  color: active ? 'hsl(var(--primary))' : 'hsl(var(--text-secondary))',
                  fontWeight: 500,
                  fontSize: '0.95rem'
                }}
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </Link>
            );
          })}

          {user ? (
            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 10px' }}>
                <img
                  src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`}
                  alt="avatar"
                  style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid var(--border-light)' }}
                />
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{user.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="btn-secondary"
                style={{ justifyContent: 'center', width: '100%' }}
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="btn-primary"
              style={{ justifyContent: 'center', width: '100%', marginTop: '8px' }}
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
