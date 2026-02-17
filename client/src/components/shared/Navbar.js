import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ links = [] }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <span className="navbar-brand">
        Event <span>Mgmt</span>
      </span>

      <div className="navbar-links">
        {links.map(({ label, to }) => (
          <button
            key={to}
            className={`nav-btn ${location.pathname === to ? 'active' : ''}`}
            onClick={() => navigate(to)}
          >
            {label}
          </button>
        ))}

        <button className="nav-btn danger" onClick={handleLogout}>
          LogOut
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
