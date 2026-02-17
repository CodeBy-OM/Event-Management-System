const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true, trim: true },
  email:   { type: String, trim: true },
  phone:   { type: String, trim: true },
  status:  { type: String, enum: ['Invited', 'Confirmed', 'Declined'], default: 'Invited' }
}, { timestamps: true });

module.exports = mongoose.model('Guest', guestSchema);
