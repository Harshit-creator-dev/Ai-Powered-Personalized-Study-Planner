import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  CalendarDays,
  FolderKanban,
  TrendingUp,
  Info,
  Sparkles,
  BookOpenCheck,
  X,
  LogOut,
  User,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const { currentPlan } = useApp();
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Create Plan', path: '/create-plan', icon: <PlusCircle size={20} />, highlight: true },
    { label: 'Timetable', path: '/timetable', icon: <CalendarDays size={20} /> },
    { label: 'My Study Plans', path: '/my-plans', icon: <FolderKanban size={20} /> },
    { label: 'Progress Tracker', path: '/progress', icon: <TrendingUp size={20} /> },
    { label: 'About Project', path: '/about', icon: <Info size={20} /> },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="sidebar-overlay"
          aria-label="Close navigation"
        />
      )}

      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
          <div>
            {/* Logo Brand Header */}
            <div
              style={{
                padding: '20px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Link to="/" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 8px 16px -2px rgba(99, 102, 241, 0.35)',
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '1.0625rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                    InfiCreator
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
                    Saarni AI Planner
                  </div>
                </div>
              </Link>

              {/* Close Button on Mobile */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn btn-secondary btn-sm"
                style={{ padding: '6px', border: 'none', background: '#f8fafc', borderRadius: '8px', cursor: 'pointer' }}
                title="Close Sidebar"
              >
                <X size={20} color="#64748b" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav style={{ padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen && setIsOpen(false)}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '11px 16px',
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#4f46e5' : '#475569',
                    backgroundColor: isActive ? '#eef2ff' : 'transparent',
                    textDecoration: 'none',
                    transition: 'all 0.15s ease',
                    border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent',
                  })}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.highlight && (
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        backgroundColor: '#6366f1',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '6px',
                      }}
                    >
                      AI
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div>
            {/* Active Plan Card if authenticated */}
            {isAuthenticated && (
              <div style={{ padding: '0 16px 12px 16px' }}>
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <BookOpenCheck size={15} color="var(--primary)" />
                    <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      Active Plan
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {currentPlan ? currentPlan.planName : 'No Active Plan'}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom User Profile or Login Box */}
            <div style={{ padding: '16px', borderTop: '1px solid #f1f5f9', backgroundColor: '#fafbfc' }}>
              {isAuthenticated ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary-light)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        flexShrink: 0,
                      }}
                    >
                      {user?.name ? user.name[0].toUpperCase() : <User size={18} />}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {user?.name || 'Student'}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {user?.email}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={logout}
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', justifyContent: 'center', gap: '6px', color: '#dc2626' }}
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', textDecoration: 'none' }}
                  >
                    <LogIn size={15} />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', textDecoration: 'none' }}
                  >
                    <UserPlus size={15} />
                    <span>Register</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
