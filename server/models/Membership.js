const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  membershipNumber: {
    type: String,
    unique: true,
    required: true
  },
  plan: {
    type: String,
    enum: ['6months', '1year', '2years'],
    default: '6months'
  },
  status: {
    type: String,
    enum: ['active', 'cancelled', 'expired'],
    default: 'active'
  },
  startDate: { type: Date, default: Date.now },
  endDate:   { type: Date }
}, { timestamps: true });

// Auto-calculate end date based on plan
membershipSchema.pre('save', function (next) {
  if (this.isModified('plan') || this.isNew) {
    const start = this.startDate || new Date();
    const months = this.plan === '6months' ? 6 : this.plan === '1year' ? 12 : 24;
    const end = new Date(start);
    end.setMonth(end.getMonth() + months);
    this.endDate = end;
  }
  next();
});

// Generate unique membership number
membershipSchema.statics.generateMembershipNumber = async function () {
  const count = await this.countDocuments();
  return `MEM-${Date.now()}-${(count + 1).toString().padStart(4, '0')}`;
};

module.exports = mongoose.model('Membership', membershipSchema);
