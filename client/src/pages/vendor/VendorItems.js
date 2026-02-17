import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const VendorItems = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products/vendor/my');
      setProducts(res.data);
    } catch { toast.error('Failed to load products'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchProducts();
    } catch { toast.error('Delete failed'); }
  };

  const navLinks = [
    { label: 'Home',           to: '/vendor' },
    { label: 'Product Status', to: '/vendor/product-status' },
    { label: 'Request Item',   to: '/vendor/request-items' },
    { label: 'View Product',   to: '/vendor/items' }
  ];

  return (
    <div>
      <Navbar links={navLinks} />
      <div className="page-container">
        <div className="page-header">
          <h2>Your Products</h2>
          <button className="btn btn-primary" onClick={() => navigate('/vendor/add-item')}>
            + Add New Item
          </button>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No products yet</h3>
            <p>Start by adding your first product</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/vendor/add-item')}>
              Add Product
            </button>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Product Price</th>
                  <th>Available</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td>
                      {p.image ? (
                        <img
                          src={`/uploads/products/${p.image}`}
                          alt={p.name}
                          style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8 }}
                        />
                      ) : (
                        <div style={{ width: 60, height: 60, background: 'var(--bg)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📦</div>
                      )}
                    </td>
                    <td><strong>{p.name}</strong></td>
                    <td>Rs/{p.price}</td>
                    <td>
                      <span className={`badge ${p.isAvailable ? 'badge-success' : 'badge-muted'}`}>
                        {p.isAvailable ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-outline btn-sm" onClick={() => navigate(`/vendor/add-item?edit=${p._id}`)}>
                          Update
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id)}>
                          Delete
                        </button>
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

export default VendorItems;
