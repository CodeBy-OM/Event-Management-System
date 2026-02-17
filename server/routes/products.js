const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { protect, authorize } = require('../middleware/auth');
const Product = require('../models/Product');

// ── Multer setup ──────────────────────────────────────────────────────────────
const uploadDir = path.join(__dirname, '../uploads/products');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename:    (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// ── GET /api/products ─────────────────────────────────────────────────────────
// All products (for users browsing by category)
router.get('/', protect, async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isAvailable: true };

    if (category) {
      const vendorsInCat = await require('../models/User').find({ role: 'vendor', category });
      query.vendor = { $in: vendorsInCat.map(v => v._id) };
    }

    const products = await Product.find(query).populate('vendor', 'name category');
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/products/vendor/my ───────────────────────────────────────────────
// Vendor's own products
router.get('/vendor/my', protect, authorize('vendor'), async (req, res) => {
  try {
    const products = await Product.find({ vendor: req.user._id });
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── GET /api/products/vendor/:vendorId ────────────────────────────────────────
// Products of a specific vendor (for user shopping)
router.get('/vendor/:vendorId', protect, async (req, res) => {
  try {
    const products = await Product.find({ vendor: req.params.vendorId, isAvailable: true });
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/products ────────────────────────────────────────────────────────
router.post('/', protect, authorize('vendor'), upload.single('image'), async (req, res) => {
  try {
    const { name, price, description } = req.body;

    if (!name || !price)
      return res.status(400).json({ message: 'Product name and price are required' });

    const product = await Product.create({
      vendor:      req.user._id,
      name,
      price:       Number(price),
      description: description || '',
      image:       req.file ? req.file.filename : '',
      category:    req.user.category
    });

    res.status(201).json(product);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── PUT /api/products/:id ─────────────────────────────────────────────────────
router.put('/:id', protect, authorize('vendor'), upload.single('image'), async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, vendor: req.user._id });
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const { name, price, description, isAvailable } = req.body;
    if (name)        product.name        = name;
    if (price)       product.price       = Number(price);
    if (description) product.description = description;
    if (isAvailable !== undefined) product.isAvailable = isAvailable === 'true';
    if (req.file)    product.image       = req.file.filename;

    await product.save();
    res.json(product);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/products/:id ──────────────────────────────────────────────────
router.delete('/:id', protect, authorize('vendor'), async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, vendor: req.user._id });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
