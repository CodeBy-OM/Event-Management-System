const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:   { type: String, required: true },
  role:       { type: String, enum: ['admin', 'vendor', 'user'], default: 'user' },
  category:   { type: String, default: null },
  membership: { type: mongoose.Schema.Types.ObjectId, ref: 'Membership', default: null },
  isActive:   { type: Boolean, default: true },
  createdAt:  { type: Date, default: Date.now }
});

userSchema.pre('save', function (next) {
  if (!this.isModified('password')) return next();
  const user = this;
  bcrypt.hash(user.password, 12, function (err, hashed) {
    if (err) return next(err);
    user.password = hashed;
    next();
  });
});

userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);