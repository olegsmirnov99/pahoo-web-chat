require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize, Chat, Message, User, ChatUser } = require('./models');
const authController = require('./controllers/auth');
const { validateRegister, validateLogin } = require('./middleware/validation');
const authMiddleware = require('./middleware/auth');
const chatRouter = require('./routes/chats'); // Импорт нового роутера чатов
const profileRouter = require('./routes/profile');
const { Op } = require('sequelize');

const app = express();
const PORT = process.env.PORT || 1111;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Подключение к БД
sequelize.authenticate()
  .then(() => console.log('БД подключена успешно'))
  .catch(err => console.error('Ошибка подключения к БД:', err));

// Синхронизация моделей
sequelize.sync({ alter: true })
  .then(() => console.log('Модели синхронизированы'))
  .catch(err => console.error('Ошибка синхронизации моделей:', err));

// Валидация сообщений
const validateMessage = (req, res, next) => {
  const { content } = req.body; // Изменил text на content для соответствия БД
  if (!content || content.trim().length === 0) {
    return res.status(400).json({ error: 'Текст сообщения обязателен' });
  }
  if (content.length > 1000) {
    return res.status(400).json({ error: 'Сообщение слишком длинное (макс. 1000 символов)' });
  }
  next();
};

// Маршруты аутентификации
app.post('/register', validateRegister, authController.register);
app.post('/login', validateLogin, authController.login);
app.use('/profile', authMiddleware, profileRouter);

// Подключение роутера чатов
app.use('/chats', authMiddleware, chatRouter);

// Базовый эндпоинт
app.get('/', (req, res) => {
  res.json({
    status: "OK",
    endpoints: {
      auth: ['POST /register', 'POST /login'],
      chats: [
        'GET /chats',
        'GET /chats/:id/messages',
        'POST /chats/:id/messages',
        'POST /chats',
        'GET /chats/:id/search'
      ]
    }
  });
});

// Обработка 404
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Обработка ошибок
app.use((err, req, res, next) => {
  console.error('Ошибка сервера:', err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});