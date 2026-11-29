import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Layers, LogOut, User, LogIn, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ onToggleSidebar }) => {
  const { workspaceId } = useApp();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header
      className="glass-panel"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        minHeight: '64px',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={onToggleSidebar}
          className="btn btn-secondary btn-sm"
          style={{ padding: '8px', display: 'flex', alignItems: 'center' }}
          title="Toggle Navigation"
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>

        <div>
          {/* Desktop Title */}
          <div className="navbar-desktop-title">
            <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-main)' }}>
              InfiCreator AI Study Plan Generator
            </span>
            <span
              style={{
                marginLeft: '8px',
                fontSize: '0.6875rem',
                fontWeight: 700,
                backgroundColor: '#eef2ff',
                color: 'var(--primary)',
                padding: '2px 8px',
                borderRadius: '6px',
              }}
            >
              Prompt Engineering System
            </span>
          </div>

          {/* Mobile Title */}
          <div className="navbar-mobile-title">
            <span style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--text-main)' }}>
              InfiCreator
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 10px',
                borderRadius: '9999px',
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.8125rem',
                color: 'var(--text-main)',
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {user?.name ? user.name[0].toUpperCase() : <User size={12} />}
              </div>
              <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name || 'Student'}
              </span>
            </div>

            <button
              onClick={logout}
              className="btn btn-secondary btn-sm"
              style={{ padding: '6px 10px', color: '#dc2626' }}
              title="Sign Out"
            >
              <LogOut size={16} />
              <span className="navbar-desktop-title">Sign Out</span>
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Link to="/login" className="btn btn-secondary btn-sm" style={{ textDecoration: 'none' }}>
              <LogIn size={15} />
              <span>Sign In</span>
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
              <UserPlus size={15} />
              <span className="navbar-desktop-title">Register</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
