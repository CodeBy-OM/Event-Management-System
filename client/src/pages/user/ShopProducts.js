import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const ShopProducts = () => {
  const { vendorId } = useParams();
  const navigate     = useNavigate();
  const [products, setProducts] = useState([]);
  const [vendor, setVendor]     = useState(null);
  const [loading, setLoading]   = useState(true);
  const [adding, setAdding]     = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [prodRes, vendRes] = await Promise.all([
          api.get(`/products/vendor/${vendorId}`),
          api.get(`/vendor/by-category`).then(res => ({
            data: res.data.find(v => v._id === vendorId)
          }))
        ]);
        setProducts(prodRes.data);
        setVendor(vendRes.data);
      } catch { toast.error('Failed to load products'); }
      finally { setLoading(false); }
    };
    load();
  }, [vendorId]);

  const addToCart = async (productId) => {
    setAdding(productId);
    try {
      await api.post('/cart/add', { productId, quantity: 1 });
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    } finally { setAdding(null); }
  };

  return (
    <div>
      <Navbar links={[
        { label: 'Home', to: '/user' },
        { label: 'Cart', to: '/user/cart' }
      ]} />

      <div className="page-container">
        {/* Vendor name header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--primary)', color: 'white', display: 'inline-block', padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-sm)', fontWeight: 600, marginBottom: '0.5rem' }}>
            {vendor?.name || 'Vendor'}
          </div>
          <div style={{ background: 'var(--primary)', color: 'white', display: 'inline-block', padding: '0.3rem 1rem', borderRadius: 'var(--radius-sm)', marginLeft: '0.5rem', fontSize: '0.85rem' }}>
            Products
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No products available</h3>
            <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => navigate('/user/vendors')}>
              Back to Vendors
            </button>
          </div>
        ) : (
          <div className="grid-4">
            {products.map(p => (
              <div className="product-card" key={p._id}>
                {p.image ? (
                  <img
                    className="product-card-img"
                    src={`/uploads/products/${p.image}`}
                    alt={p.name}
                  />
                ) : (
                  <div className="product-card-img-placeholder">📦</div>
                )}
                <div className="product-card-body">
                  <div className="product-card-name">{p.name}</div>
                  {p.description && (
                    <div style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: '0.25rem' }}>{p.description}</div>
                  )}
                  <div className="product-card-price">Rs/{p.price}</div>
                  <div className="product-card-actions">
                    <button
                      className="btn btn-full"
                      style={{ background: 'white', color: 'var(--primary)', fontWeight: 700, marginTop: '0.5rem' }}
                      onClick={() => addToCart(p._id)}
                      disabled={adding === p._id}
                    >
                      {adding === p._id ? 'Adding...' : 'Add to Cart'}
                    </button>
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

export default ShopProducts;
