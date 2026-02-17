// ── routes/guestlist.js ───────────────────────────────────────────────────────
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Guest = require('../models/Guest');

const userOnly = [protect, authorize('user')];

router.get('/', ...userOnly, async (req, res) => {
  try {
    const guests = await Guest.find({ user: req.user._id }).sort('-createdAt');
    res.json(guests);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', ...userOnly, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name) return res.status(400).json({ message: 'Guest name is required' });
    const guest = await Guest.create({ user: req.user._id, name, email, phone });
    res.status(201).json(guest);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', ...userOnly, async (req, res) => {
  try {
    const { name, email, phone, status } = req.body;
    const guest = await Guest.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { name, email, phone, status },
      { new: true }
    );
    if (!guest) return res.status(404).json({ message: 'Guest not found' });
    res.json(guest);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', ...userOnly, async (req, res) => {
  try {
    await Guest.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Guest removed' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
