import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const statusMap = {
  'Received':           { class: 'badge-warning', icon: '📬' },
  'Ready for Shipping': { class: 'badge-primary',  icon: '📦' },
  'Out For Delivery':   { class: 'badge-warning',  icon: '🚚' },
  'Delivered':          { class: 'badge-success',  icon: '✅' }
};

const OrderStatus = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my')
      .then(res => setOrders(res.data))
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/user' }, { label: 'Check Status', to: '/user/orders' }]} />
      <div className="page-container">
        <div className="page-header">
          <h2>User Order Status</h2>
          <span className="badge badge-primary">{orders.length} order(s)</span>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No orders placed yet</h3>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>E-mail</th>
                  <th>Address</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => {
                  const s = statusMap[order.status] || { class: 'badge-muted', icon: '❓' };
                  return (
                    <tr key={order._id}>
                      <td><strong>{order.name}</strong></td>
                      <td>{order.email}</td>
                      <td style={{ maxWidth: 200 }}>{order.address}, {order.city}, {order.state} - {order.pinCode}</td>
                      <td>
                        <span className={`badge ${s.class}`}>{s.icon} {order.status}</span>
                      </td>
                      <td><strong>Rs/{order.grandTotal}</strong></td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderStatus;
