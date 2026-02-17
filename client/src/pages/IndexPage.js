import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const IndexPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect logged-in users to their dashboard
  const getDashboard = () => {
    if (!user) return null;
    if (user.role === 'admin')  return '/admin';
    if (user.role === 'vendor') return '/vendor';
    return '/user';
  };

  const dashboard = getDashboard();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1E2A4A 0%, #2D3A6B 50%, #1E2A4A 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{
          width: '80px', height: '80px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1rem',
          fontSize: '2.5rem'
        }}>🎉</div>
        <h1 style={{ color: 'white', fontFamily: 'Playfair Display, serif', fontSize: '3rem', marginBottom: '0.5rem' }}>
          Event Management System
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}>
          Plan, manage, and execute unforgettable events
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {dashboard ? (
          <button className="btn btn-primary btn-lg" onClick={() => navigate(dashboard)}>
            Go to Dashboard
          </button>
        ) : (
          <>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Login
            </button>
            <button
              className="btn btn-lg"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}
              onClick={() => navigate('/register/user')}
            >
              Register as User
            </button>
            <button
              className="btn btn-lg"
              style={{ background: 'rgba(245,158,11,0.2)', color: '#F59E0B', border: '2px solid #F59E0B' }}
              onClick={() => navigate('/register/vendor')}
            >
              Register as Vendor
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default IndexPage;
