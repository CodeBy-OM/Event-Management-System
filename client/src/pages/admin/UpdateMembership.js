import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const PLANS = [
  { value: '6months', label: '6 Months (extend)' },
  { value: '1year',   label: '1 Year (extend)' },
  { value: '2years',  label: '2 Years (extend)' }
];

const UpdateMembership = () => {
  const navigate = useNavigate();
  const [membershipNumber, setMembershipNumber] = useState('');
  const [membership, setMembership]   = useState(null);
  const [plan,    setPlan]    = useState('6months');
  const [status,  setStatus]  = useState('active');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const fetchMembership = async () => {
    if (!membershipNumber.trim()) {
      toast.error('Enter a membership number');
      return;
    }
    setFetching(true);
    try {
      const res = await api.get(`/memberships/${membershipNumber.trim()}`);
      setMembership(res.data);
      setPlan(res.data.plan);
      setStatus(res.data.status);
    } catch {
      toast.error('Membership not found');
      setMembership(null);
    } finally { setFetching(false); }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!membership) return;
    setLoading(true);
    try {
      await api.put(`/memberships/${membership._id}`, { plan, status });
      toast.success('Membership updated!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/admin' }]} />
      <div className="page-container" style={{ maxWidth: '560px' }}>
        <div className="page-header"><h2>Update Membership for Vendor</h2></div>

        {/* Step 1: Enter membership number */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div className="card-header">Step 1 — Enter Membership Number</div>
          <div className="card-body">
            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Membership Number is mandatory. Based on it, the rest of the fields will be populated.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <input
                className="form-control"
                placeholder="e.g. MEM-1234567890-0001"
                value={membershipNumber}
                onChange={e => setMembershipNumber(e.target.value)}
              />
              <button className="btn btn-primary" onClick={fetchMembership} disabled={fetching}>
                {fetching ? '...' : 'Find'}
              </button>
            </div>
          </div>
        </div>

        {/* Step 2: Edit membership (populated after find) */}
        {membership && (
          <div className="card">
            <div className="card-header">Step 2 — Update Membership</div>
            <div className="card-body">
              {/* Membership info */}
              <div style={{ background: 'var(--bg)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <div><strong>Vendor:</strong> {membership.vendor?.name}</div>
                  <div><strong>Email:</strong> {membership.vendor?.email}</div>
                  <div><strong>Category:</strong> {membership.vendor?.category}</div>
                  <div><strong>Start Date:</strong> {new Date(membership.startDate).toLocaleDateString()}</div>
                  <div><strong>End Date:</strong> {new Date(membership.endDate).toLocaleDateString()}</div>
                  <div><strong>Current Plan:</strong> {membership.plan}</div>
                </div>
              </div>

              <form onSubmit={handleUpdate}>
                {/* Plan - radio (only one selectable, default 6months) */}
                <div className="form-group">
                  <label className="form-label">Extend Membership By (default: 6 months)</label>
                  <div className="radio-group">
                    {PLANS.map(({ value, label }) => (
                      <label key={value} className="radio-label">
                        <input type="radio" name="plan" value={value} checked={plan === value} onChange={() => setPlan(value)} />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Status - checkbox for cancel */}
                <div className="form-group">
                  <label className="form-label">Membership Status</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={status === 'cancelled'}
                      onChange={e => setStatus(e.target.checked ? 'cancelled' : 'active')}
                      style={{ accentColor: 'var(--danger)', width: '16px', height: '16px' }}
                    />
                    <span>Cancel this membership (checked = cancelled)</span>
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button type="button" className="btn btn-outline btn-full" onClick={() => navigate('/admin')}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Membership'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdateMembership;
