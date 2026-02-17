import React, { useState } from 'react';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const InsertItemPage = () => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/vendor/product', form);
      toast.success("Item added successfully");
    } catch (err) {
      toast.error("Failed to add item");
    }
  };

  return (
    <div className="container">
      <h2>Insert New Item</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Category"
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
};

export default InsertItemPage;
