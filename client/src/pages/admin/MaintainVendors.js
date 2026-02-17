import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const MaintainVendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVendors = async () => {
    try {
      const res = await api.get('/admin/vendors');
      setVendors(res.data);
    } catch { toast.error('Failed to load vendors'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchVendors(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this vendor?')) return;
    try {
      await api.delete(`/admin/vendors/${id}`);
      toast.success('Vendor deleted');
      fetchVendors();
    } catch { toast.error('Delete failed'); }
  };

  const getCategoryIcon = (cat) => {
    const icons = { Catering: '🍽️', Florist: '🌸', Decoration: '🎨', Lighting: '💡' };
    return icons[cat] || '🏪';
  };

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/admin' }]} />
      <div className="page-container">
        <div className="page-header">
          <h2>Manage Vendors</h2>
          <span className="badge badge-primary">{vendors.length} vendors</span>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : vendors.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏪</div>
            <h3>No vendors registered yet</h3>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Category</th>
                  <th>Membership</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map(v => (
                  <tr key={v._id}>
                    <td><strong>{v.name}</strong></td>
                    <td>{v.email}</td>
                    <td>
                      <span>{getCategoryIcon(v.category)} {v.category}</span>
                    </td>
                    <td>
                      {v.membership ? (
                        <span className="badge badge-success">
                          {v.membership.membershipNumber} · {v.membership.plan}
                        </span>
                      ) : (
                        <span className="badge badge-muted">None</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${v.isActive ? 'badge-success' : 'badge-danger'}`}>
                        {v.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(v._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MaintainVendors;
