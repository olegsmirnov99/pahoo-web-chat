const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = {
  generateToken: (user) => {
    return jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
  },

  verifyToken: (token) => {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('Недействительный токен');
    }
  }
};