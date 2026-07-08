const jwt = require('jsonwebtoken');

// Creates a signed JWT for a given user id, valid for 30 days
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

module.exports = generateToken;
