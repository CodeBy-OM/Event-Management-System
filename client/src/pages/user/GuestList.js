import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const GuestList = () => {
  const [guests, setGuests]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors]   = useState({});
  const [editId, setEditId]   = useState(null);

  const fetchGuests = async () => {
    try {
      const res = await api.get('/guestlist');
      setGuests(res.data);
    } catch { toast.error('Failed to load guests'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchGuests(); }, []);

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Guest name is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      if (editId) {
        await api.put(`/guestlist/${editId}`, form);
        toast.success('Guest updated');
      } else {
        await api.post('/guestlist', form);
        toast.success('Guest added');
      }
      setForm({ name: '', email: '', phone: '' });
      setEditId(null);
      setShowForm(false);
      fetchGuests();
    } catch { toast.error('Failed to save guest'); }
  };

  const handleEdit = (guest) => {
    setForm({ name: guest.name, email: guest.email || '', phone: guest.phone || '' });
    setEditId(guest._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this guest?')) return;
    try {
      await api.delete(`/guestlist/${id}`);
      toast.success('Guest removed');
      fetchGuests();
    } catch { toast.error('Delete failed'); }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/guestlist/${id}`, { status });
      fetchGuests();
    } catch { toast.error('Update failed'); }
  };

  const statusColors = { Invited: 'badge-primary', Confirmed: 'badge-success', Declined: 'badge-danger' };

  return (
    <div>
      <Navbar links={[
        { label: 'Home',   to: '/user' },
        { label: 'Update', to: '#' },
        { label: 'Delete', to: '#' }
      ]} />

      <div className="page-container">
        <div className="page-header">
          <h2>Guest List</h2>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ name: '', email: '', phone: '' }); }}>
            {showForm ? 'Cancel' : '+ Add Guest'}
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">{editId ? 'Edit Guest' : 'Add New Guest'}</div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input
                      className={`form-control ${errors.name ? 'error' : ''}`}
                      placeholder="Guest name"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                    {errors.name && <p className="form-error">{errors.name}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-control" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-control" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">
                  {editId ? 'Update Guest' : 'Add Guest'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Guests table */}
        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : guests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <h3>No guests added yet</h3>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {guests.map(g => (
                  <tr key={g._id}>
                    <td><strong>{g.name}</strong></td>
                    <td>{g.email || '—'}</td>
                    <td>{g.phone || '—'}</td>
                    <td>
                      <select
                        className="form-control"
                        style={{ width: 'auto', padding: '0.3rem 0.6rem', fontSize: '0.85rem' }}
                        value={g.status}
                        onChange={e => handleStatusChange(g._id, e.target.value)}
                      >
                        <option value="Invited">Invited</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-outline btn-sm" onClick={() => handleEdit(g)}>Update</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(g._id)}>Delete</button>
                      </div>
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

export default GuestList;
