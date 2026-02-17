const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name:        { type: String, required: true, trim: true },
  price:       { type: Number, required: true, min: 0 },
  image:       { type: String, default: '' },    // filename or URL
  description: { type: String, default: '' },
  category:    { type: String, default: '' },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
