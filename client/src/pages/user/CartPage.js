import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const CartPage = () => {
  const navigate  = useNavigate();
  const [cart, setCart]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(null);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data);
    } catch { toast.error('Failed to load cart'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCart(); }, []);

  const handleQuantityChange = async (productId, qty) => {
    if (qty < 1) return;
    try {
      const res = await api.put(`/cart/item/${productId}`, { quantity: qty });
      setCart(res.data);
    } catch { toast.error('Update failed'); }
  };

  const handleRemove = async (productId) => {
    setRemoving(productId);
    try {
      const res = await api.delete(`/cart/item/${productId}`);
      setCart(res.data);
      toast.success('Item removed');
    } catch { toast.error('Remove failed'); }
    finally { setRemoving(null); }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Clear entire cart?')) return;
    try {
      await api.delete('/cart/clear');
      setCart({ items: [], grandTotal: 0 });
      toast.success('Cart cleared');
    } catch { toast.error('Failed to clear cart'); }
  };

  const grandTotal = cart?.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) || 0;
  const items      = cart?.items || [];

  const navLinks = [
    { label: 'Home',           to: '/user' },
    { label: 'View Product',   to: '/user/vendors' },
    { label: 'Request Item',   to: '/user/vendors' },
    { label: 'Product Status', to: '/user/orders' }
  ];

  return (
    <div>
      <Navbar links={navLinks} />
      <div className="page-container">
        <div style={{ background: 'rgba(59,91,219,0.08)', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)' }}>
          🛒 Shopping Cart
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/user/vendors')}>
              Browse Vendors
            </button>
          </div>
        ) : (
          <>
            <div className="table-container cart-table">
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.product?._id || item._id}>
                      <td>
                        {item.product?.image ? (
                          <img
                            src={`/uploads/products/${item.product.image}`}
                            alt={item.product?.name}
                            style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8 }}
                          />
                        ) : (
                          <div style={{ width: 56, height: 56, background: 'var(--bg)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📦</div>
                        )}
                      </td>
                      <td><strong>{item.product?.name}</strong></td>
                      <td>Rs/{item.price}</td>
                      <td>
                        <input
                          type="number"
                          className="quantity-input"
                          min="1"
                          value={item.quantity}
                          onChange={e => handleQuantityChange(item.product?._id, parseInt(e.target.value))}
                        />
                      </td>
                      <td><strong>Rs/{item.price * item.quantity}</strong></td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemove(item.product?._id)}
                          disabled={removing === item.product?._id}
                        >
                          {removing === item.product?._id ? '...' : 'Remove'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Grand total bar */}
            <div className="grand-total-bar">
              <span>Grand Total: Rs/{grandTotal}</span>
              <button className="btn btn-danger btn-sm" onClick={handleClearAll}>Delete All</button>
            </div>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate('/user/checkout')}
              >
                Proceed to CheckOut →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
