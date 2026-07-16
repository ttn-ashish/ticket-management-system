require('dotenv').config();

const env = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ticket-management',
  nodeEnv: process.env.NODE_ENV || 'development',
};

module.exports = env;
