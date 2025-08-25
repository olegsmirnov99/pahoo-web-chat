const bcrypt = require('bcrypt');
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  console.log('[MODEL] Инициализация модели User');
  const User = sequelize.define('User', {
    username: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      validate: {
        len: [3, 20],
        is: /^[a-zA-Z0-9_]+$/
      }
    },
    email: {
      type: DataTypes.STRING(255),
      unique: true,
      allowNull: false,
      validate: {
        isEmail: true
      }
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  });


  User.beforeCreate(async (user, options) => {
    if (user.password) {
      console.log('[REGISTER] Хеширование пароля...');
      const salt = await bcrypt.genSalt(10);
      user.password_hash = await bcrypt.hash(user.password, salt);
      console.log('[REGISTER] Пароль хеширован');
      console.log('[REGISTER] Создание пользователя в БД:', {
        username,
        email,
        password_hash: password_hash ? '***' : 'MISSING'
      });
    }
  });

  User.beforeUpdate(async (user, options) => {
    if (user.changed('password')) {
      const salt = await bcrypt.genSalt(10);
      user.password_hash = await bcrypt.hash(user.password, salt);
    }
  });

  User.prototype.setPassword = async function(password) {
    const salt = await bcrypt.genSalt(10);
    this.password_hash = await bcrypt.hash(password, salt);
  };

  User.prototype.comparePassword = async function(password) {
    return bcrypt.compare(password, this.password_hash);
  };

  User.associate = (models) => {
    User.belongsToMany(models.Chat, {
      through: models.ChatUser,
      as: 'chats',
      foreignKey: 'user_id'
    });

    User.hasMany(models.Message, { foreignKey: 'user_id', as: 'messages' });
  };

  console.log('[MODEL] Атрибуты модели User:', Object.keys(User.rawAttributes));

  return User;
};