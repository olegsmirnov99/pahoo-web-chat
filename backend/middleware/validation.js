const validateRegister = (req, res, next) => {
  const { username, email, password } = req.body;
  
  if (!username && !email) {
    return res.status(400).json({ error: 'Укажите имя пользователя или email' });
  }

  if (!password) {
    return res.status(400).json({ error: 'Пароль обязателен' });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'Пароль должен быть минимум 8 символов' });
  }

  if (username && !/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    return res.status(400).json({ 
      error: 'Имя пользователя должно содержать 3-20 символов (буквы, цифры, подчеркивание)' 
    });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Некорректный формат email' });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { identifier, password } = req.body;
  
  if (!identifier || !password) {
    return res.status(400).json({ error: 'Все поля обязательны' });
  }

  next();
};

module.exports = { validateRegister, validateLogin };