const { User } = require('../models');
const jwt = require('../config/jwt');
const bcrypt = require('bcrypt');

module.exports = {
  register: async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await User.create({ 
        username, 
        password // Middleware автоматически хеширует
      });
      
      const token = jwt.generateToken(user);
      
      res.status(201).json({ 
        user: { id: user.id, username: user.username },
        token 
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  login: async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await User.findOne({ where: { username } });

      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ error: 'Неверные учетные данные' });
      }

      const token = jwt.generateToken(user);
      res.json({ token });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};