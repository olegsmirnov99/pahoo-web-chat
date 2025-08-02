const { User } = require('../models');
const jwt = require('../config/jwt');
const bcrypt = require('bcrypt');
const { Op } = require('sequelize');

module.exports = {
  register: async (req, res) => {
    console.log('[REGISTER] Начало обработки запроса');
    try {
      const { username, email, password } = req.body;

      console.log('[REGISTER] Полученные данные:', {
        username,
        email,
        password: password ? '***' : 'MISSING'
      });
      
      // Проверка существующего пользователя
      console.log('[REGISTER] Поиск существующего пользователя...');
      const existingUser = await User.findOne({
        where: {
          [Op.or]: [{ username }, { email }]
        }
      });
      
      if (existingUser) {
        console.log('[REGISTER] Конфликт: пользователь уже существует');
        if (existingUser.username === username) {
          return res.status(400).json({ error: 'Пользователь с таким именем уже существует' });
        }
        if (existingUser.email === email) {
          return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
        }
      }
      
      // Создаем пользователя
      const user = User.build({ username, email });
      
      // Устанавливаем пароль
      await user.setPassword(password);
      
      // Сохраняем в БД
      await user.save();

      console.log('[REGISTER] Пользователь создан. ID:', user.id);
      
      const token = jwt.generateToken(user);
      console.log('[REGISTER] Токен сгенерирован');
      
      res.status(201).json({ 
        user: { id: user.id, username: user.username, email: user.email },
        token 
      });
    } catch (error) {
      console.error('Registration error:', error);
      
      // Улучшенная обработка ошибок
      let errorMessage = 'Ошибка регистрации';
      if (error.name === 'SequelizeValidationError') {
        errorMessage = error.errors.map(e => e.message).join(', ');
      } else if (error.message === 'Password is required') {
        errorMessage = 'Пароль обязателен';
      }
      
      res.status(400).json({ error: errorMessage });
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

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Неверные учетные данные' });
      }

      const token = jwt.generateToken(user);
      res.json({ 
        token,
        user: { id: user.id, username: user.username, email: user.email }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  }
};