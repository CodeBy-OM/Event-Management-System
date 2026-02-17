import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const PAYMENT_METHODS = ['Cash', 'UPI'];

const CheckoutPage = () => {
  const navigate  = useNavigate();
  const [cart, setCart]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [placedOrder, setPlacedOrder]   = useState(null);
  const [errors, setErrors]     = useState({});

  const [form, setForm] = useState({
    name: '', email: '', number: '', address: '',
    city: '', state: '', pinCode: '',
    paymentMethod: 'Cash'
  });

  useEffect(() => {
    api.get('/cart')
      .then(res => setCart(res.data))
      .catch(() => toast.error('Failed to load cart'))
      .finally(() => setLoading(false));
  }, []);

  const grandTotal = cart?.items?.reduce((s, i) => s + i.price * i.quantity, 0) || 0;

  const validate = () => {
    const e = {};
    const required = ['name', 'email', 'number', 'address', 'city', 'state', 'pinCode'];
    required.forEach(k => { if (!form[k]) e[k] = 'Required'; });
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await api.post('/orders/checkout', form);
      setPlacedOrder(res.data);
      setShowThankYou(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally { setSubmitting(false); }
  };

  const Field = ({ label, name, type = 'text' }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        type={type}
        className={`form-control ${errors[name] ? 'error' : ''}`}
        placeholder={label}
        value={form[name]}
        onChange={e => setForm({ ...form, [name]: e.target.value })}
      />
      {errors[name] && <p className="form-error">{errors[name]}</p>}
    </div>
  );

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/user' }, { label: 'Cart', to: '/user/cart' }]} />

      <div className="page-container" style={{ maxWidth: '700px' }}>
        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : (
          <>
            {/* Order summary bar */}
            <div style={{ background: 'var(--primary)', color: 'white', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>{cart?.items?.length || 0} Item(s)</span>
              <span>Grand Total: Rs/{grandTotal}</span>
            </div>

            <div className="card">
              <div className="card-header">Details — Delivery Information</div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="checkout-grid">
                    <Field label="Name"   name="name" />
                    <Field label="Number" name="number" />
                    <Field label="E-mail" name="email" type="email" />

                    {/* Payment method dropdown */}
                    <div className="form-group">
                      <label className="form-label">Payment Method</label>
                      <select
                        className="form-control"
                        value={form.paymentMethod}
                        onChange={e => setForm({ ...form, paymentMethod: e.target.value })}
                      >
                        {PAYMENT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        Drop Down: Cash / UPI
                      </p>
                    </div>

                    <Field label="Address" name="address" />
                    <Field label="State"   name="state" />
                    <Field label="City"    name="city" />
                    <Field label="Pin Code" name="pinCode" />
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={submitting}
                      style={{ minWidth: '200px' }}
                    >
                      {submitting ? 'Placing Order...' : 'Order Now'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Thank You Modal / Popup */}
      {showThankYou && placedOrder && (
        <div className="modal-overlay">
          <div className="modal" style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>PopUp</p>
            <h2 style={{ color: 'var(--success)', marginBottom: '1rem' }}>🎉 THANK YOU!</h2>

            <div style={{ background: 'var(--primary)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontWeight: 700 }}>
              Total Amount: Rs/{placedOrder.grandTotal}
            </div>

            {/* Order summary grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {[
                { label: 'Name',           value: placedOrder.name },
                { label: 'Number',         value: placedOrder.number },
                { label: 'E-mail',         value: placedOrder.email },
                { label: 'Payment Method', value: placedOrder.paymentMethod },
                { label: 'Address',        value: placedOrder.address },
                { label: 'State',          value: placedOrder.state },
                { label: 'City',           value: placedOrder.city },
                { label: 'Pin Code',       value: placedOrder.pinCode }
              ].map(({ label, value }) => (
                <div key={label} style={{ background: 'var(--primary)', color: 'white', padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{label}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{value}</div>
                </div>
              ))}
            </div>

            <button
              className="btn btn-primary btn-full"
              onClick={() => { setShowThankYou(false); navigate('/user'); }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
