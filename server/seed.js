const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/event_management');
    console.log('Connected to MongoDB');

    const existing = await User.findOne({ email: 'admin@ems.com' });
    if (existing) {
      console.log('Admin already exists');
      return process.exit(0);
    }

    await User.create({ name: 'System Admin', email: 'admin@ems.com', password: 'admin123', role: 'admin' });
    console.log('Admin created — email: admin@ems.com  password: admin123');
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();