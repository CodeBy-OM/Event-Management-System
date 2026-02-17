const express = require('express');
const router  = express.Router();
const jwt     = require('jsonwebtoken');
const User    = require('../models/User');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'jwt_secret', { expiresIn: '7d' });

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required' });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user)           return res.status(401).json({ message: 'Invalid credentials' });
    if (!user.isActive)  return res.status(403).json({ message: 'Account deactivated' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user._id);
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, category: user.category }
    });
  } catch (err) {
    console.error('LOGIN ERROR:', err.message);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/register/user
router.post('/register/user', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required' });
    if (password.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters' });

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const user = await User.create({ name, email, password, role: 'user' });
    const token = signToken(user._id);
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('REGISTER USER ERROR:', err.message);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/register/vendor
router.post('/register/vendor', async (req, res) => {
  try {
    const { name, email, password, category } = req.body;
    if (!name || !email || !password || !category)
      return res.status(400).json({ message: 'All fields are required' });
    if (password.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters' });

    const validCategories = ['Catering', 'Florist', 'Decoration', 'Lighting'];
    if (!validCategories.includes(category))
      return res.status(400).json({ message: 'Invalid category' });

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const vendor = await User.create({ name, email, password, role: 'vendor', category });
    const token = signToken(vendor._id);
    res.status(201).json({
      token,
      user: { id: vendor._id, name: vendor.name, email: vendor.email, role: vendor.role, category: vendor.category }
    });
  } catch (err) {
    console.error('REGISTER VENDOR ERROR:', err.message);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;