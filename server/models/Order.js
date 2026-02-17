const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name:     String,
  price:    Number,
  quantity: Number,
  image:    String
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items:      [orderItemSchema],
  grandTotal: { type: Number, required: true },

  // Billing / delivery details
  name:          { type: String, required: true },
  email:         { type: String, required: true },
  number:        { type: String, required: true },
  address:       { type: String, required: true },
  city:          { type: String, required: true },
  state:         { type: String, required: true },
  pinCode:       { type: String, required: true },
  paymentMethod: { type: String, enum: ['Cash', 'UPI'], default: 'Cash' },

  // Order fulfilment status
  status: {
    type: String,
    enum: ['Received', 'Ready for Shipping', 'Out For Delivery', 'Delivered'],
    default: 'Received'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
