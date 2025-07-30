const { User } = require('../models');
const jwt = require('../config/jwt');
const bcrypt = require('bcrypt');
const { Op } = require('sequelize');

module.exports = {
  register: async (req, res) => {
    try {
      const { username, email, password } = req.body;
      
      // Проверка существующего пользователя
      const existingUser = await User.findOne({
        where: {
          [Op.or]: [
            { username },
            { email }
          ]
        }
      });
      
      if (existingUser) {
        if (existingUser.username === username) {
          return res.status(400).json({ error: 'Пользователь с таким именем уже существует' });
        }
        if (existingUser.email === email) {
          return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
        }
      }
      
      const user = await User.create({ 
        username, 
        email,
        password
      });
      
      const token = jwt.generateToken(user);
      
      res.status(201).json({ 
        user: { id: user.id, username: user.username, email: user.email },
        token 
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  login: async (req, res) => {
    try {
      const { identifier, password } = req.body;
      
      // Ищем пользователя по email или username
      const user = await User.findOne({
        where: {
          [Op.or]: [
            { email: identifier },
            { username: identifier }
          ]
        }
      });

      if (!user) {
        return res.status(401).json({ error: 'Неверные учетные данные' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password_hash);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Неверные учетные данные' });
      }

      const token = jwt.generateToken(user);
      res.json({ 
        token,
        user: { id: user.id, username: user.username, email: user.email }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};