import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Pages
import IndexPage        from './pages/IndexPage';
import LoginPage        from './pages/LoginPage';
import UserRegister     from './pages/UserRegister';
import VendorRegister   from './pages/VendorRegister';

// Admin
import AdminDashboard   from './pages/admin/AdminDashboard';
import MaintainUsers    from './pages/admin/MaintainUsers';
import MaintainVendors  from './pages/admin/MaintainVendors';
import AddMembership    from './pages/admin/AddMembership';
import UpdateMembership from './pages/admin/UpdateMembership';
import VendorMembershipManagement from "./pages/admin/VendorMembershipManagement";
// Vendor
import VendorDashboard  from './pages/vendor/VendorDashboard';
import VendorItems      from './pages/vendor/VendorItems';
import AddNewItem       from './pages/vendor/AddNewItem';
import VendorTransactions from './pages/vendor/VendorTransactions';
import ProductStatus    from './pages/vendor/ProductStatus';
import RequestItems     from './pages/vendor/RequestItems';
import VendorMainPage from "./pages/vendor/VendorMainPage";
import InsertItemPage from "./pages/vendor/InsertItemPage";

// User
import UserDashboard    from './pages/user/UserDashboard';
import VendorList       from './pages/user/VendorList';
import ShopProducts     from './pages/user/ShopProducts';
import CartPage         from './pages/user/CartPage';
import CheckoutPage     from './pages/user/CheckoutPage';
import OrderStatus      from './pages/user/OrderStatus';
import GuestList        from './pages/user/GuestList';
import PaymentPage from "./pages/user/PaymentPage";
import OrderSummaryPage from "./pages/user/OrderSummaryPage";

// Protected route wrapper
const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/"                element={<IndexPage />} />
      <Route path="/login"           element={<LoginPage />} />
      <Route path="/register/user"   element={<UserRegister />} />
      <Route path="/register/vendor" element={<VendorRegister />} />

      {/* Admin */}
      <Route path="/admin"           element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/users"              element={<ProtectedRoute roles={['admin']}><MaintainUsers /></ProtectedRoute>} />
      <Route path="/admin/vendors"            element={<ProtectedRoute roles={['admin']}><MaintainVendors /></ProtectedRoute>} />
      <Route path="/admin/memberships/add"    element={<ProtectedRoute roles={['admin']}><AddMembership /></ProtectedRoute>} />
      <Route path="/admin/memberships/update" element={<ProtectedRoute roles={['admin']}><UpdateMembership /></ProtectedRoute>} />
      <Route path="/admin/vendors/membership-management" element={<ProtectedRoute roles={['admin']}><VendorMembershipManagement /></ProtectedRoute>} />
      

      {/* Vendor */}
      <Route path="/vendor"                  element={<ProtectedRoute roles={['vendor']}><VendorDashboard /></ProtectedRoute>} />
      <Route path="/vendor/items"            element={<ProtectedRoute roles={['vendor']}><VendorItems /></ProtectedRoute>} />
      <Route path="/vendor/add-item"         element={<ProtectedRoute roles={['vendor']}><AddNewItem /></ProtectedRoute>} />
      <Route path="/vendor/transactions"     element={<ProtectedRoute roles={['vendor']}><VendorTransactions /></ProtectedRoute>} />
      <Route path="/vendor/product-status"   element={<ProtectedRoute roles={['vendor']}><ProductStatus /></ProtectedRoute>} />
      <Route path="/vendor/request-items"    element={<ProtectedRoute roles={['vendor']}><RequestItems /></ProtectedRoute>} />
      <Route path="/vendor/mainpage"         element={<ProtectedRoute roles={['vendor']}><VendorMainPage /></ProtectedRoute>} />
      <Route path="/vendor/insert-item"      element={<ProtectedRoute roles={['vendor']}><InsertItemPage /></ProtectedRoute>} />
      {/* User */}
      <Route path="/user"                       element={<ProtectedRoute roles={['user']}><UserDashboard /></ProtectedRoute>} />
      <Route path="/user/vendors"               element={<ProtectedRoute roles={['user']}><VendorList /></ProtectedRoute>} />
      <Route path="/user/vendors/:vendorId/shop" element={<ProtectedRoute roles={['user']}><ShopProducts /></ProtectedRoute>} />
      <Route path="/user/cart"                  element={<ProtectedRoute roles={['user']}><CartPage /></ProtectedRoute>} />
      <Route path="/user/checkout"              element={<ProtectedRoute roles={['user']}><CheckoutPage /></ProtectedRoute>} />
      <Route path="/user/orders"                element={<ProtectedRoute roles={['user']}><OrderStatus /></ProtectedRoute>} />
      <Route path="/user/guests"                element={<ProtectedRoute roles={['user']}><GuestList /></ProtectedRoute>} />
      <Route path="/user/payment"                element={<ProtectedRoute roles={['user']}><PaymentPage /></ProtectedRoute>} />
      <Route path="/user/order-summary"         element={<ProtectedRoute roles={['user']}><OrderSummaryPage /></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
