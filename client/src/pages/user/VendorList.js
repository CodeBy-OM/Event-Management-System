import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const CATEGORIES = ['Catering', 'Florist', 'Decoration', 'Lighting'];

const VendorList = () => {
  const navigate   = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [vendors, setVendors]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [category, setCategory] = useState(searchParams.get('category') || '');

  const fetchVendors = async (cat) => {
    setLoading(true);
    try {
      const params = cat ? `?category=${cat}` : '';
      const res = await api.get(`/vendor/by-category${params}`);
      setVendors(res.data);
    } catch { toast.error('Failed to load vendors'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchVendors(category); }, [category]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setSearchParams(cat ? { category: cat } : {});
  };

  const getCategoryIcon = (cat) => {
    const icons = { Catering: '🍽️', Florist: '🌸', Decoration: '🎨', Lighting: '💡' };
    return icons[cat] || '🏪';
  };

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/user' }, { label: 'Cart', to: '/user/cart' }]} />
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2>Vendors</h2>
            {category && <p>Category: <strong>{category}</strong></p>}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${!category ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleCategoryChange('')}
            >All</button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {getCategoryIcon(cat)} {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : vendors.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏪</div>
            <h3>No vendors found in this category</h3>
          </div>
        ) : (
          <>
            {/* Category header */}
            {category && (
              <div style={{ background: 'var(--primary)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', display: 'inline-block', fontWeight: 600 }}>
                Vendor · {category}
              </div>
            )}

            <div className="grid-4">
              {vendors.map(v => (
                <div className="vendor-card" key={v._id} onClick={() => navigate(`/user/vendors/${v._id}/shop`)}>
                  <div style={{ fontSize: '2rem' }}>{getCategoryIcon(v.category)}</div>
                  <div className="vendor-card-name">{v.name}</div>
                  <div className="vendor-card-contact">{v.email}</div>
                  <div className="vendor-card-contact" style={{ opacity: 0.7, fontSize: '0.8rem' }}>{v.category}</div>
                  <button
                    className="btn"
                    style={{ background: 'white', color: 'var(--primary)', marginTop: '0.5rem', fontWeight: 700 }}
                  >
                    Shop Item
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VendorList;
