import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const UserRegister = () => {
  const navigate  = useNavigate();
  const { login } = useAuth();
  const [form, setForm]       = useState({ name: '', email: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name)     e.name     = 'Name is required';
    if (!form.email)    e.email    = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await api.post('/auth/register/user', form);
      login(res.data.user, res.data.token);
      toast.success('Account created! Welcome!');
      navigate('/user');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button
          onClick={() => navigate('/login')}
          style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer' }}
        >← Back</button>

        <div className="auth-header">
          <span className="auth-logo">Event Management System</span>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Register as a User</p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            { label: 'Name', key: 'name', type: 'text', placeholder: 'Full name' },
            { label: 'Email', key: 'email', type: 'email', placeholder: 'Email address' },
            { label: 'Password', key: 'password', type: 'password', placeholder: 'Create a password' }
          ].map(({ label, key, type, placeholder }) => (
            <div className="form-group" key={key}>
              <label className="form-label">{label}</label>
              <input
                type={type}
                className={`form-control ${errors[key] ? 'error' : ''}`}
                placeholder={placeholder}
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
              />
              {errors[key] && <p className="form-error">{errors[key]}</p>}
            </div>
          ))}

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserRegister;
