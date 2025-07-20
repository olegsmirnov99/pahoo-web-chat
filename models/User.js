const bcrypt = require('bcrypt');
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    username: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false
    },
    password_hash: {  // Переименуем поле
      type: DataTypes.STRING(255),
      allowNull: false
    }
  });

  // Хеширование перед сохранением
  User.beforeCreate(async (user) => {
    const salt = await bcrypt.genSalt(10);
    user.password_hash = await bcrypt.hash(user.password, salt);
  });

  return User;
};