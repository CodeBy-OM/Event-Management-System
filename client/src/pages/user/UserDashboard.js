import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/shared/Navbar';
import { useAuth } from '../../context/AuthContext';

const CATEGORIES = ['Catering', 'Florist', 'Decoration', 'Lighting'];

const UserDashboard = () => {
  const navigate  = useNavigate();
  const { user }  = useAuth();

  const menuItems = [
    { label: 'Vendor',       to: '/user/vendors',  icon: '🏪' },
    { label: 'Cart',         to: '/user/cart',     icon: '🛒' },
    { label: 'Guest List',   to: '/user/guests',   icon: '👥' },
    { label: 'Order Status', to: '/user/orders',   icon: '📦' }
  ];

  return (
    <div>
      <Navbar links={[
        { label: 'Vendor',       to: '/user/vendors' },
        { label: 'Cart',         to: '/user/cart' },
        { label: 'Guest List',   to: '/user/guests' },
        { label: 'Order Status', to: '/user/orders' }
      ]} />

      <div className="page-container">
        <div className="welcome-banner">WELCOME USER — {user?.name}</div>

        {/* Category quick-access (dropdown style) */}
        <div style={{ background: 'rgba(59,91,219,0.08)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '1rem 1.5rem', marginBottom: '2rem' }}>
          <p style={{ fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Browse by Category</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className="btn btn-outline btn-sm"
                onClick={() => navigate(`/user/vendors?category=${cat}`)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
          {menuItems.map(({ label, to, icon }) => (
            <button
              key={to}
              onClick={() => navigate(to)}
              style={{
                background: 'var(--primary)', color: 'white',
                border: 'none', borderRadius: 'var(--radius-lg)',
                padding: '2rem 1.5rem',
                cursor: 'pointer', transition: 'var(--transition)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
                fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary-dark)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <span style={{ fontSize: '2.5rem' }}>{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
