const User = require('../models/User');

const getAllUsers = async () => {
  return User.find().sort({ name: 1 });
};

const getUserById = async (id) => {
  return User.findById(id);
};

module.exports = { getAllUsers, getUserById };
