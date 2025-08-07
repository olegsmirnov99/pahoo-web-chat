require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authController = require('./controllers/auth');
const { validateRegister, validateLogin } = require('./middleware/validation');
const authMiddleware = require('./middleware/auth');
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

// Временно до появления БД
const chats = new Map([
  [1, { id: 1, name: "Общий чат", userIds: [1, 2], isActive: true }],
  [2, { id: 2, name: "Техподдержка", userIds: [1, 3], isActive: true }]
]);

const messages = new Map([
  [1, [
    { id: 1, chatId: 1, userId: 1, text: "Привет!", createdAt: new Date() },
    { id: 2, chatId: 1, userId: 2, text: "Как дела?", createdAt: new Date() }
  ]],
  [2, [
    { id: 3, chatId: 2, userId: 3, text: "Помогите с API", createdAt: new Date() }
  ]]
]);

// Валидация сообщений(потом убрать отсюда)
const validateMessage = (req, res, next) => {
  const { text } = req.body;
  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: 'Текст сообщения обязателен' });
  }
  if (text.length > 1000) {
    return res.status(400).json({ error: 'Сообщение слишком длинное (макс. 1000 символов)' });
  }
  next();
};

// Маршруты аутентификации
app.post('/register', validateRegister, authController.register);
app.post('/login', validateLogin, authController.login);
app.use('/profile', authMiddleware, profileRouter);

// API для чатов
app.get('/chats', authMiddleware, (req, res) => {
  try {
    const userChats = Array.from(chats.values())
      .filter(chat => chat.userIds.includes(req.user.id) && chat.isActive);

    res.json(userChats);
  } catch (error) {
    console.error('Ошибка получения чатов:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

app.get('/chats/:id/messages', authMiddleware, (req, res) => {
  try {
    const chatId = parseInt(req.params.id);
    const chat = chats.get(chatId);

    if (!chat || !chat.isActive) {
      return res.status(404).json({ error: 'Чат не найден' });
    }

    if (!chat.userIds.includes(req.user.id)) {
      return res.status(403).json({ error: 'Доступ запрещен' });
    }

    const chatMessages = messages.get(chatId) || [];
    res.json(chatMessages.sort((a, b) => a.createdAt - b.createdAt));
  } catch (error) {
    console.error('Ошибка получения сообщений:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

app.post('/chats/:id/messages', authMiddleware, validateMessage, (req, res) => {
  try {
    const chatId = parseInt(req.params.id);
    const { text } = req.body;
    const chat = chats.get(chatId);

    if (!chat || !chat.isActive) {
      return res.status(404).json({ error: 'Чат не найден' });
    }

    if (!chat.userIds.includes(req.user.id)) {
      return res.status(403).json({ error: 'Доступ запрещен' });
    }

    const newMessage = {
      id: Date.now(),
      chatId,
      userId: req.user.id,
      text: text.trim(),
      createdAt: new Date()
    };

    if (!messages.has(chatId)) {
      messages.set(chatId, []);
    }
    messages.get(chatId).push(newMessage);

    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Ошибка отправки сообщения:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Создание нового чата
app.post('/chats', authMiddleware, (req, res) => {
  try {
    const { name, userIds } = req.body;
    const currentUserId = req.user.id;
    if (!Array.isArray(userIds)) {
      return res.status(400).json({ error: 'userIds должен быть массивом' });
    }
    // Добавляем текущего пользователя в чат, если его нет
    if (!userIds.includes(currentUserId)) {
      userIds.push(currentUserId);
    }
    const newChat = {
      id: Date.now(),
      name: name || `Чат ${Date.now()}`,
      userIds,
      isActive: true,
      createdAt: new Date()
    };
    chats.set(newChat.id, newChat);
    messages.set(newChat.id, []);
    res.status(201).json(newChat);
  } catch (error) {
    console.error('Ошибка создания чата:', error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

app.get('/', (req, res) => {
  res.json({
    status: "OK",
    endpoints: {
      auth: ['POST /register', 'POST /login'],
      chats: ['GET /chats', 'GET /chats/:id/messages', 'POST /chats/:id/messages', 'POST /chats']
    }
  });
});
//Вообще не очень нужно но оставлю
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});