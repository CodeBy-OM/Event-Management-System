import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const RequestItems = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/vendor/request-items')
      .then(res => setOrders(res.data))
      .catch(() => toast.error('Failed to load requests'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar links={[
        { label: 'Home',         to: '/vendor' },
        { label: 'Request Item', to: '/vendor/request-items' },
        { label: 'View Product', to: '/vendor/items' }
      ]} />
      <div className="page-container">
        <div className="page-header"><h2>User Requests</h2></div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📨</div>
            <h3>No requests yet</h3>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {orders.map(order => (
              <div className="card" key={order._id}>
                <div className="card-header">Order #{order._id.slice(-8)}</div>
                <div className="card-body" style={{ fontSize: '0.9rem' }}>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <strong>{order.name}</strong>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{order.email} · {order.number}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{order.address}, {order.city} - {order.pinCode}</div>
                  </div>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                    {order.items?.map((item, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0' }}>
                        <span>{item.name} × {item.quantity}</span>
                        <span>Rs/{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>
                    Total: Rs/{order.grandTotal}
                  </div>
                  <div style={{ marginTop: '0.5rem' }}>
                    <span className={`badge ${order.status === 'Delivered' ? 'badge-success' : 'badge-primary'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestItems;
