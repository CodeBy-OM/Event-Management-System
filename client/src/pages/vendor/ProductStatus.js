import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const STATUS_OPTIONS = ['Received', 'Ready for Shipping', 'Out For Delivery', 'Delivered'];

const ProductStatus = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState({});   // { orderId: status }
  const [updating, setUpdating] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/vendor');
      setOrders(res.data);
      const init = {};
      res.data.forEach(o => { init[o._id] = o.status; });
      setSelected(init);
    } catch { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleUpdate = async (orderId) => {
    setUpdating(orderId);
    try {
      await api.put(`/orders/${orderId}/status`, { status: selected[orderId] });
      toast.success('Status updated!');
      fetchOrders();
    } catch { toast.error('Update failed'); }
    finally { setUpdating(null); }
  };

  return (
    <div>
      <Navbar links={[
        { label: 'Home', to: '/vendor' },
        { label: 'View Product', to: '/vendor/items' },
        { label: 'Request Item', to: '/vendor/request-items' }
      ]} />

      <div className="page-container">
        <div className="page-header">
          <h2>Product Status</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Update order fulfilment status</p>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <h3>No orders to update</h3>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map(order => (
              <div className="card" key={order._id}>
                <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Order #{order._id.slice(-8)} — {order.name}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{order.email}</span>
                </div>
                <div className="card-body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <p style={{ marginBottom: '1rem', fontWeight: 600 }}>Update Status</p>
                      {/* Radio buttons - only one can be selected */}
                      <div className="radio-group">
                        {STATUS_OPTIONS.map(opt => (
                          <label key={opt} className="radio-label">
                            <input
                              type="radio"
                              name={`status-${order._id}`}
                              value={opt}
                              checked={selected[order._id] === opt}
                              onChange={() => setSelected(prev => ({ ...prev, [order._id]: opt }))}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>

                      <button
                        className="btn btn-primary"
                        style={{ marginTop: '1rem' }}
                        onClick={() => handleUpdate(order._id)}
                        disabled={updating === order._id}
                      >
                        {updating === order._id ? 'Updating...' : 'Update'}
                      </button>
                    </div>

                    <div>
                      <p style={{ marginBottom: '0.75rem', fontWeight: 600 }}>Ordered Items</p>
                      {order.items?.map((item, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                          <span>{item.name} × {item.quantity}</span>
                          <span>Rs/{item.price * item.quantity}</span>
                        </div>
                      ))}
                      <div style={{ fontWeight: 700, marginTop: '0.5rem', color: 'var(--primary)' }}>
                        Total: Rs/{order.grandTotal}
                      </div>
                    </div>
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

export default ProductStatus;
