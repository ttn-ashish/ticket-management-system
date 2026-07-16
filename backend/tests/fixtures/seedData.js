const User = require('../../src/models/User');

const users = [
  { name: 'Alice Agent', email: 'alice@example.com', role: 'Agent' },
  { name: 'Bob Admin', email: 'bob@example.com', role: 'Admin' },
  { name: 'Carol Support', email: 'carol@example.com', role: 'Agent' },
];

const seedUsers = async () => {
  return User.insertMany(users);
};

module.exports = { users, seedUsers };
