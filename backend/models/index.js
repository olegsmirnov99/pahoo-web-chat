require('dotenv').config();
const { Sequelize } = require('sequelize');
const User = require('./User');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false
  }
);

const models = {
  User: User(sequelize)
};

// Связи моделей (если будут)
Object.values(models).forEach(model => {
  if (model.associate) model.associate(models);
});

module.exports = {
  sequelize,
  ...models
};