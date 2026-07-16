require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const users = [
  { name: 'Alice Agent', email: 'alice@example.com', role: 'Agent' },
  { name: 'Bob Admin', email: 'bob@example.com', role: 'Admin' },
  { name: 'Carol Support', email: 'carol@example.com', role: 'Agent' },
];

const seed = async () => {
  await connectDB();
  await User.deleteMany({});
  const created = await User.insertMany(users);
  console.log(`Seeded ${created.length} users`);
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
