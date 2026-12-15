require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

async function seedAdmin() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || 'admin@mernapp.com';
  const password = process.env.ADMIN_PASSWORD || 'Admin@12345';

  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    existing.isBlocked = false;
    await existing.save();
    console.log(`Admin ready: ${email}`);
  } else {
    const hash = await bcrypt.hash(password, 10);
    await User.create({
      name: 'Platform Admin',
      email,
      password: hash,
      role: 'admin',
      bio: 'System Administrator',
    });
    console.log(`Admin created: ${email} / ${password}`);
  }

  await mongoose.disconnect();
}

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
