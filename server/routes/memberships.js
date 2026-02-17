const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Membership = require('../models/Membership');
const User = require('../models/User');

const adminOnly = [protect, authorize('admin')];

// ── GET /api/memberships ──────────────────────────────────────────────────────
router.get('/', ...adminOnly, async (req, res) => {
  try {
    const memberships = await Membership.find().populate('vendor', 'name email category');
    res.json(memberships);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/memberships/:membershipNumber ────────────────────────────────────
router.get('/:membershipNumber', protect, async (req, res) => {
  try {
    const membership = await Membership.findOne({ membershipNumber: req.params.membershipNumber })
      .populate('vendor', 'name email category');
    if (!membership) return res.status(404).json({ message: 'Membership not found' });
    res.json(membership);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/memberships ─────────────────────────────────────────────────────
// Add membership for a vendor (admin only)
router.post('/', ...adminOnly, async (req, res) => {
  try {
    const { vendorId, plan = '6months' } = req.body;

    if (!vendorId) return res.status(400).json({ message: 'Vendor ID is required' });

    const vendor = await User.findById(vendorId);
    if (!vendor || vendor.role !== 'vendor')
      return res.status(404).json({ message: 'Vendor not found' });

    const membershipNumber = await Membership.generateMembershipNumber();
    const membership = await Membership.create({ vendor: vendorId, membershipNumber, plan });

    // Link membership to vendor
    vendor.membership = membership._id;
    await vendor.save();

    res.status(201).json(membership);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── PUT /api/memberships/:id ──────────────────────────────────────────────────
// Update membership - extend or cancel (admin only)
router.put('/:id', ...adminOnly, async (req, res) => {
  try {
    const { plan, status } = req.body;
    const membership = await Membership.findById(req.params.id);
    if (!membership) return res.status(404).json({ message: 'Membership not found' });

    if (plan)   membership.plan   = plan;
    if (status) membership.status = status;
    await membership.save(); // pre-save hook recalculates endDate

    res.json(membership);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
