const express = require('express');
const cors = require('cors'); //нужен для работы с React

const app = express();
const PORT = 1111;
// Временный костыль, который надо будет заменить как сделаем БД.
const users = [];

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());
// GET /
app.get('/', (req, res) => {
  res.json({ status: "OK" });
});
// POST /register
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Необходимо указать имя пользователя и пароль." });
  }
  // Добавить проверку на дубликаты в БД.
  users.push({ username, password });
  res.status(201).json({ message: "Пользователь успешно зарегистрирован." });
});
// POST /login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Неверное имя пользователя или пароль." });
  }
  res.json({ token: "test" });
});
// Запуск.
app.listen(PORT, () => {
  console.log(`Сервак запущен на http://localhost:${PORT}`);
});
