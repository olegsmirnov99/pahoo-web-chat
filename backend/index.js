require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authController = require('./controllers/auth');
const { validateRegister, validateLogin } = require('./middleware/validation');
const authMiddleware = require('./middleware/auth');
const chatRouter = require('./routes/chats');
const profileRouter = require('./routes/profile');
const usersRouter = require('./routes/users');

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

// Маршруты аутентификации
app.post('/register', validateRegister, authController.register);
app.post('/login', validateLogin, authController.login);

// Подключение роутеров
app.use('/chats', authMiddleware, chatRouter);
app.use('/profile', authMiddleware, profileRouter);
app.use('/users', authMiddleware, usersRouter);

// Базовый эндпоинт
app.get('/', (req, res) => {
  res.json({
    status: "OK",
    endpoints: {
      auth: ['POST /register', 'POST /login'],
      chats: [
        'POST /chats',
        'GET /chats/:chatId/messages',
        'GET /chats/:chatId/search'
      ],
      profile: ['GET /profile/me']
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