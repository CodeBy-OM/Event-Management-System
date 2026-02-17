# 🎉 Event Management System — MERN Stack

A full-stack **Event Management System** built with **MongoDB, Express, React, Node.js**.

---

## 📋 Features

### Roles & Access
| Role   | Capabilities |
|--------|-------------|
| **Admin** | Maintenance menu (admin-only), manage users/vendors, add/update memberships |
| **Vendor** | Add/manage products, view transactions, update order status, see user requests |
| **User** | Browse vendors by category, add to cart, checkout, track orders, manage guest list |

### Flow (matches the wireframe charts)
```
START → INDEX → LOGIN
  ├─ ADMIN → Maintenance Menu (admin only)
  │    ├─ Add/Update Memberships
  │    ├─ Add/Update User, Vendor
  │    ├─ Users Management
  │    └─ Vendor Management
  │
  ├─ VENDOR → Main Page
  │    ├─ Your Item  → Insert / Delete
  │    ├─ Add New Item
  │    └─ Transaction → Product Status / User Request / View Product
  │
  └─ USER → Dashboard
       ├─ Vendor → Payment → Total Amount → Cancel
       ├─ Cart → (checkout flow)
       ├─ Guest List → Update / Delete
       └─ Order Status → Check Status
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 16
- MongoDB running locally (`mongod`) or a MongoDB Atlas URI

### 1. Clone & Install

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env — set your MONGO_URI and secrets
```

### 3. Seed the Admin Account

```bash
node server/seed.js
```
This creates:
- **Email:** admin@ems.com
- **Password:** admin123

### 4. Start Development

```bash
npm run dev
```
- Backend:  http://localhost:5000
- Frontend: http://localhost:3000

### 5. Production Build

```bash
cd client && npm run build
cd .. && NODE_ENV=production npm start
```

---

## 📁 Project Structure

```
event-management-system/
├── server/
│   ├── index.js              # Express entry point
│   ├── seed.js               # Admin account seeder
│   ├── middleware/
│   │   └── auth.js           # JWT + role guard
│   ├── models/
│   │   ├── User.js           # Admin, Vendor, User roles
│   │   ├── Membership.js     # Vendor memberships
│   │   ├── Product.js        # Vendor products
│   │   ├── Cart.js           # User shopping cart
│   │   ├── Order.js          # Orders with status tracking
│   │   └── Guest.js          # User guest list
│   └── routes/
│       ├── auth.js           # Login, register (user/vendor)
│       ├── admin.js          # User & vendor management
│       ├── memberships.js    # Add/update vendor memberships
│       ├── products.js       # CRUD products (vendor)
│       ├── cart.js           # Cart operations
│       ├── orders.js         # Checkout, status updates
│       ├── vendor.js         # Vendor-specific helpers
│       ├── user.js           # User profile
│       └── guestlist.js      # Guest management
│
└── client/src/
    ├── App.js                # All routes + ProtectedRoute
    ├── context/
    │   └── AuthContext.js    # Global auth state (JWT)
    ├── utils/
    │   └── api.js            # Axios instance with interceptors
    ├── index.css             # Design system + global styles
    ├── components/
    │   └── shared/
    │       └── Navbar.js     # Shared navigation bar
    └── pages/
        ├── IndexPage.js      # Landing page
        ├── LoginPage.js      # Login (all roles)
        ├── UserRegister.js   # User signup
        ├── VendorRegister.js # Vendor signup (with category)
        ├── admin/
        │   ├── AdminDashboard.js      # Maintenance menu
        │   ├── MaintainUsers.js       # Manage users
        │   ├── MaintainVendors.js     # Manage vendors
        │   ├── AddMembership.js       # Add vendor membership
        │   └── UpdateMembership.js    # Update/cancel membership
        ├── vendor/
        │   ├── VendorDashboard.js     # Vendor home
        │   ├── VendorItems.js         # View/manage products
        │   ├── AddNewItem.js          # Add product
        │   ├── VendorTransactions.js  # Transaction history
        │   ├── ProductStatus.js       # Update order status
        │   └── RequestItems.js        # User order requests
        └── user/
            ├── UserDashboard.js       # User home + categories
            ├── VendorList.js          # Browse vendors by category
            ├── ShopProducts.js        # Shop vendor products
            ├── CartPage.js            # Shopping cart
            ├── CheckoutPage.js        # Checkout + thank you popup
            ├── OrderStatus.js         # Track orders
            └── GuestList.js           # Event guest list
```

---

## 🔐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login (all roles) |
| POST | `/api/auth/register/user` | Register as user |
| POST | `/api/auth/register/vendor` | Register as vendor |

### Admin (requires admin JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | All users |
| PUT | `/api/admin/users/:id` | Update user |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/vendors` | All vendors |
| DELETE | `/api/admin/vendors/:id` | Delete vendor |

### Memberships (admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/memberships` | All memberships |
| GET | `/api/memberships/:membershipNumber` | Find by number |
| POST | `/api/memberships` | Add membership for vendor |
| PUT | `/api/memberships/:id` | Update/cancel membership |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | All products (optionally filter by category) |
| GET | `/api/products/vendor/my` | Vendor's own products |
| GET | `/api/products/vendor/:vendorId` | Products of specific vendor |
| POST | `/api/products` | Create product (vendor) |
| PUT | `/api/products/:id` | Update product (vendor) |
| DELETE | `/api/products/:id` | Delete product (vendor) |

### Cart (user only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get cart |
| POST | `/api/cart/add` | Add item |
| PUT | `/api/cart/item/:productId` | Update quantity |
| DELETE | `/api/cart/item/:productId` | Remove item |
| DELETE | `/api/cart/clear` | Clear cart |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders/checkout` | Place order |
| GET | `/api/orders/my` | User's orders |
| GET | `/api/orders/vendor` | Vendor's orders |
| PUT | `/api/orders/:id/status` | Update order status |

---

## 🎨 Design Decisions

- **Radio buttons** — only one option selectable (membership plan, order status)
- **Checkboxes** — checked = yes, unchecked = no (cancel membership)
- **Passwords** hidden on all login forms
- **Admin-only maintenance menu** — enforced by JWT role guards
- **Session-style routing** — role-based redirects on login

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Custom CSS Design System |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| File Upload | Multer |
| Notifications | react-toastify |
