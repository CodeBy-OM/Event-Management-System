import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const VendorTransactions = () => {
  const navigate = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/vendor')
      .then(res => setOrders(res.data))
      .catch(() => toast.error('Failed to load transactions'))
      .finally(() => setLoading(false));
  }, []);

  const statusClass = {
    'Received':           'badge-warning',
    'Ready for Shipping': 'badge-primary',
    'Out For Delivery':   'badge-warning',
    'Delivered':          'badge-success'
  };

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/vendor' }, { label: 'User Request', to: '/vendor/request-items' }]} />
      <div className="page-container">
        <div className="page-header"><h2>Transactions</h2></div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💳</div>
            <h3>No transactions yet</h3>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td><code style={{ fontSize: '0.8rem' }}>{o._id.slice(-8)}</code></td>
                    <td>
                      <div><strong>{o.name}</strong></div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{o.email}</div>
                    </td>
                    <td>{o.items?.length || 0} item(s)</td>
                    <td><strong>Rs/{o.grandTotal}</strong></td>
                    <td>{o.paymentMethod}</td>
                    <td>
                      <span className={`badge ${statusClass[o.status] || 'badge-muted'}`}>
                        {o.status}
                      </span>
                    </td>
                    <td>{new Date(o.createdAt).toLocaleDateString()}</td>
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

export default VendorTransactions;
