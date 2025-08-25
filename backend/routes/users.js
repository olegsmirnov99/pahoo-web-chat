// routes/users.js
const express = require('express');
const { User } = require('../models');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Получить список всех пользователей
router.get('/', authMiddleware, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'username', 'email'],
      raw: true
    });
    res.json( users );
  } catch (error) {
    console.error('Ошибка при получении пользователей:', error);
    res.status(500).json({ error: 'Не удалось получить список пользователей' });
  }
});

module.exports = router;
