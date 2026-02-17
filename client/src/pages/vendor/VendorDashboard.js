import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/shared/Navbar';
import { useAuth } from '../../context/AuthContext';

const VendorDashboard = () => {
  const navigate = useNavigate();
  const { user }  = useAuth();

  const menuItems = [
    { label: 'Your Items',   to: '/vendor/items',        icon: '📦' },
    { label: 'Add New Item', to: '/vendor/add-item',     icon: '➕' },
    { label: 'Transaction',  to: '/vendor/transactions',  icon: '💳' }
  ];

  return (
    <div>
      <Navbar links={[
        { label: 'Your Item',     to: '/vendor/items' },
        { label: 'Add New Item',  to: '/vendor/add-item' },
        { label: 'Transaction',   to: '/vendor/transactions' }
      ]} />

      <div className="page-container">
        <div className="welcome-banner">
          Welcome Vendor — {user?.name}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {menuItems.map(({ label, to, icon }) => (
            <button
              key={to}
              onClick={() => navigate(to)}
              style={{
                background: 'var(--bg-card)',
                border: '2px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                cursor: 'pointer',
                transition: 'var(--transition)',
                textAlign: 'center',
                fontSize: '1rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                color: 'var(--text-primary)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--primary)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--bg-card)';
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{icon}</div>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
