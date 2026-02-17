import React from 'react';
import { useNavigate } from 'react-router-dom';

const VendorMainPage = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Vendor Main Page</h2>
      <button onClick={() => navigate('/vendor/items')}>
        Your Items
      </button>
      <button onClick={() => navigate('/vendor/add')}>
        Add New Item
      </button>
      <button onClick={() => navigate('/vendor/transactions')}>
        Transactions
      </button>
    </div>
  );
};

export default VendorMainPage;
