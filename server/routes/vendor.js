// ── routes/vendor.js ──────────────────────────────────────────────────────────
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');

// GET /api/vendor/by-category?category=Florist
router.get('/by-category', protect, authorize('user'), async (req, res) => {
  try {
    const { category } = req.query;
    const query = { role: 'vendor', isActive: true };
    if (category) query.category = category;
    const vendors = await User.find(query).select('-password').populate('membership');
    res.json(vendors);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/vendor/all  (admin)
router.get('/all', protect, authorize('admin'), async (req, res) => {
  try {
    const vendors = await User.find({ role: 'vendor' }).select('-password').populate('membership');
    res.json(vendors);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/vendor/request-items — vendor sees user requests (orders with their products)
router.get('/request-items', protect, authorize('vendor'), async (req, res) => {
  try {
    const Order = require('../models/Order');
    const Product = require('../models/Product');

    const myProducts = await Product.find({ vendor: req.user._id });
    const myProductIds = myProducts.map(p => p._id.toString());

    const orders = await Order.find({
      'items.product': { $in: myProductIds }
    }).sort('-createdAt');

    res.json(orders);
} catch (err) {
  console.error(err);
  res.status(500).json({ message: err.message });
}


});

module.exports = router;
