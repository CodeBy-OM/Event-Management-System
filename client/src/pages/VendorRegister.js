import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['Catering', 'Florist', 'Decoration', 'Lighting'];

const VendorRegister = () => {
  const navigate  = useNavigate();
  const { login } = useAuth();
  const [form, setForm]       = useState({ name: '', email: '', password: '', category: '' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name)     e.name     = 'Name is required';
    if (!form.email)    e.email    = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (!form.category) e.category = 'Please select a category';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await api.post('/auth/register/vendor', form);
      login(res.data.user, res.data.token);
      toast.success('Vendor account created!');
      navigate('/vendor');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">Event Management System</span>
          <h2 className="auth-title">Vendor Registration</h2>
          <p className="auth-subtitle">Create your vendor account</p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            { label: 'Name', key: 'name', type: 'text', placeholder: 'Business / full name' },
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

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className={`form-control ${errors.category ? 'error' : ''}`}
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              <option value="">-- Select Category --</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <p className="form-error">{errors.category}</p>}
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.2rem' }}>
            <button type="button" className="btn btn-outline btn-full" onClick={() => navigate('/login')}>
              Back
            </button>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Creating...' : 'Sign Up'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VendorRegister;
