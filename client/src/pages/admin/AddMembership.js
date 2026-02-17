import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const PLANS = [
  { value: '6months', label: '6 Months' },
  { value: '1year',   label: '1 Year' },
  { value: '2years',  label: '2 Years' }
];

const AddMembership = () => {
  const navigate = useNavigate();
  const [vendors, setVendors]   = useState([]);
  const [form, setForm]         = useState({ vendorId: '', plan: '6months' });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    api.get('/admin/vendors').then(res => setVendors(res.data)).catch(() => {});
  }, []);

  const validate = () => {
    const e = {};
    if (!form.vendorId) e.vendorId = 'Please select a vendor';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post('/memberships', form);
      toast.success('Membership added successfully!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add membership');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/admin' }]} />
      <div className="page-container" style={{ maxWidth: '560px' }}>
        <div className="page-header">
          <h2>Add Membership for Vendor</h2>
        </div>

        <div className="card">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              {/* Vendor selector */}
              <div className="form-group">
                <label className="form-label">Select Vendor *</label>
                <select
                  className={`form-control ${errors.vendorId ? 'error' : ''}`}
                  value={form.vendorId}
                  onChange={e => setForm({ ...form, vendorId: e.target.value })}
                >
                  <option value="">-- Select a Vendor --</option>
                  {vendors.map(v => (
                    <option key={v._id} value={v._id}>
                      {v.name} ({v.category}) {v.membership ? '— has membership' : ''}
                    </option>
                  ))}
                </select>
                {errors.vendorId && <p className="form-error">{errors.vendorId}</p>}
              </div>

              {/* Plan - radio buttons (only one can be selected) */}
              <div className="form-group">
                <label className="form-label">Membership Plan * (by default: 6 months)</label>
                <div className="radio-group">
                  {PLANS.map(({ value, label }) => (
                    <label key={value} className="radio-label">
                      <input
                        type="radio"
                        name="plan"
                        value={value}
                        checked={form.plan === value}
                        onChange={() => setForm({ ...form, plan: value })}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline btn-full" onClick={() => navigate('/admin')}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                  {loading ? 'Adding...' : 'Add Membership'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddMembership;
