const validateUser = (req, res, next) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Все поля обязательны' });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'Пароль должен быть минимум 8 символов' });
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return res.status(400).json({ error: 'Логин может содержать только буквы, цифры и подчеркивание' });
  }

  next();
};

module.exports = { validateUser };