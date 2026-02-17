import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../../components/shared/Navbar';
import api from '../../utils/api';

const AddNewItem = () => {
  const navigate = useNavigate();
  const [form, setForm]       = useState({ name: '', price: '', description: '' });
  const [image, setImage]     = useState(null);
  const [preview, setPreview] = useState('');
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name)  e.name  = 'Product name is required';
    if (!form.price) e.price = 'Price is required';
    else if (isNaN(form.price) || Number(form.price) < 0) e.price = 'Enter a valid price';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name',        form.name);
      formData.append('price',       form.price);
      formData.append('description', form.description);
      if (image) formData.append('image', image);

      await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success('Product added!');
      navigate('/vendor/items');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <Navbar links={[{ label: 'Home', to: '/vendor' }, { label: 'Your Items', to: '/vendor/items' }]} />
      <div className="page-container" style={{ maxWidth: '600px' }}>
        <div className="page-header"><h2>Add New Product</h2></div>

        <div className="card">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  placeholder="e.g. Wedding Cake"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Product Price (Rs) *</label>
                <input
                  type="number"
                  className={`form-control ${errors.price ? 'error' : ''}`}
                  placeholder="e.g. 500"
                  value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })}
                />
                {errors.price && <p className="form-error">{errors.price}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Brief description of your product"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImageChange}
                />
                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    style={{ marginTop: '0.75rem', width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                  />
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline btn-full" onClick={() => navigate('/vendor/items')}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                  {loading ? 'Adding...' : 'Add The Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewItem;
