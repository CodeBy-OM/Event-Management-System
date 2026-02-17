const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const userOnly = [protect, authorize('user')];

// ── GET /api/cart ─────────────────────────────────────────────────────────────
router.get('/', ...userOnly, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) cart = { user: req.user._id, items: [], grandTotal: 0 };
    res.json(cart);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/cart/add ────────────────────────────────────────────────────────
router.post('/add', ...userOnly, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    const existingItem = cart.items.find(i => i.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({ product: productId, quantity: Number(quantity), price: product.price });
    }

    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── PUT /api/cart/item/:productId ─────────────────────────────────────────────
router.put('/item/:productId', ...userOnly, async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.find(i => i.product.toString() === req.params.productId);
    if (!item) return res.status(404).json({ message: 'Item not in cart' });

    item.quantity = Number(quantity);
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/cart/item/:productId ─────────────────────────────────────────
router.delete('/item/:productId', ...userOnly, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(i => i.product.toString() !== req.params.productId);
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/cart/clear ────────────────────────────────────────────────────
router.delete('/clear', ...userOnly, async (req, res) => {
  try {
    await Cart.findOneAndDelete({ user: req.user._id });
    res.json({ message: 'Cart cleared' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
