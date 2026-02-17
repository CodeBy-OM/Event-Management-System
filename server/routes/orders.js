const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// ── POST /api/orders/checkout ─────────────────────────────────────────────────
router.post('/checkout', protect, authorize('user'), async (req, res) => {
  try {
    const { name, email, number, address, city, state, pinCode, paymentMethod } = req.body;

    if (!name || !email || !number || !address || !city || !state || !pinCode)
      return res.status(400).json({ message: 'All delivery fields are required' });

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: 'Cart is empty' });

    const items = cart.items.map(item => ({
      product:  item.product._id,
      name:     item.product.name,
      price:    item.price,
      quantity: item.quantity,
      image:    item.product.image
    }));

    const grandTotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      items,
      grandTotal,
      name, email, number, address, city, state, pinCode,
      paymentMethod: paymentMethod || 'Cash'
    });

    // Clear the cart after order
    await Cart.findOneAndDelete({ user: req.user._id });

    res.status(201).json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/orders/my ───────────────────────────────────────────────────────
router.get('/my', protect, authorize('user'), async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
    res.json(orders);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/orders/vendor ────────────────────────────────────────────────────
// Vendor sees orders containing their products
router.get('/vendor', protect, authorize('vendor'), async (req, res) => {
  try {
    const Product = require('../models/Product');
    const myProducts = await Product.find({ vendor: req.user._id });
    const myProductIds = myProducts.map(p => p._id.toString());

    const orders = await Order.find({
      'items.product': { $in: myProductIds }
    }).sort('-createdAt');

    // Filter items to only vendor's products
    const filtered = orders.map(order => ({
      ...order.toObject(),
      items: order.items.filter(i => myProductIds.includes(i.product?.toString()))
    }));

    res.json(filtered);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── PUT /api/orders/:id/status ────────────────────────────────────────────────
// Vendor updates order status
router.put('/:id/status', protect, authorize('vendor'), async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Received', 'Ready for Shipping', 'Out For Delivery', 'Delivered'];
    if (!validStatuses.includes(status))
      return res.status(400).json({ message: 'Invalid status' });

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
