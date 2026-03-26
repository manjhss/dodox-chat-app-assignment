require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  MAX_USERS: parseInt(process.env.MAX_USERS) || 3
};
