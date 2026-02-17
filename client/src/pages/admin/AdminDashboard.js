import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/shared/Navbar';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user }  = useAuth();

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/admin' }]} />

      <div className="page-container">
        <div className="welcome-banner">Welcome Admin</div>

        {/* Maintenance Menu - Admin Access Only */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            🔐 Maintenance Menu <span style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>(Admin access only)</span>
          </div>
          <div className="card-body">
            <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
              Manage users, vendors, and memberships from this panel.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {[
                { label: '👤 Maintain Users',   to: '/admin/users',              desc: 'View and manage user accounts' },
                { label: '🏪 Maintain Vendors',  to: '/admin/vendors',             desc: 'View and manage vendor accounts' },
                { label: '➕ Add Membership',    to: '/admin/memberships/add',     desc: 'Create membership for vendor' },
                { label: '✏️ Update Membership', to: '/admin/memberships/update',  desc: 'Update or cancel membership' }
              ].map(({ label, to, desc }) => (
                <button
                  key={to}
                  onClick={() => navigate(to)}
                  style={{
                    background: 'var(--primary)', color: 'white',
                    border: 'none', borderRadius: 'var(--radius-md)',
                    padding: '1.5rem', cursor: 'pointer',
                    textAlign: 'left', transition: 'var(--transition)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-dark)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--primary)'}
                >
                  <div style={{ fontWeight: 700, marginBottom: '0.4rem' }}>{label}</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>{desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
