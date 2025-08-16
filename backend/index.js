const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models'); // Импортируем из моделей
const authController = require('./controllers/auth');
const { validateRegister, validateLogin } = require('./middleware/validation');
const profileRouter = require('./routes/profile');
const authMiddleware = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 1111;


app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// Проверка подключения к БД
sequelize.authenticate()
  .then(() => console.log('БД подключена'))
  .catch(err => console.error('Ошибка БД:', err));

// Синхронизация моделей с БД
sequelize.sync({ alter: true })
  .then(() => console.log('Таблицы синхронизированы'))
  .catch(console.error);

// Маршруты
app.post('/register', validateRegister, authController.register);
app.post('/login', validateLogin, authController.login);
app.use('/profile', authMiddleware, profileRouter); // Защищенный маршрут

app.get('/', (req, res) => {
  res.json({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});