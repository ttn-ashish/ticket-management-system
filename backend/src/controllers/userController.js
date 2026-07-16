const userService = require('../services/userService');

const listUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json({ success: true, data: users });
};

module.exports = { listUsers };
