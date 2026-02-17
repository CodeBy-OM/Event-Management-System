const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');

const adminOnly = [protect, authorize('admin')];

// ── GET /api/admin/users ──────────────────────────────────────────────────────
router.get('/users', ...adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort('-createdAt');
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/admin/vendors ────────────────────────────────────────────────────
router.get('/vendors', ...adminOnly, async (req, res) => {
  try {
    const vendors = await User.find({ role: 'vendor' }).select('-password').populate('membership').sort('-createdAt');
    res.json(vendors);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── PUT /api/admin/users/:id ──────────────────────────────────────────────────
router.put('/users/:id', ...adminOnly, async (req, res) => {
  try {
    const { name, email, isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, isActive },
      { new: true, runValidators: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/admin/users/:id ───────────────────────────────────────────────
router.delete('/users/:id', ...adminOnly, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/admin/vendors/:id ────────────────────────────────────────────
router.delete('/vendors/:id', ...adminOnly, async (req, res) => {
  try {
    const vendor = await User.findByIdAndDelete(req.params.id);
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
    res.json({ message: 'Vendor deleted successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
