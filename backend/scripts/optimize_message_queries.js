const { sequelize } = require('../models');

async function optimizeMessageQueries() {
  try {
    // Создание материализованного представления для быстрого доступа
    await sequelize.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS recent_messages_view AS
      SELECT m.id, m.chat_id, m.user_id, m.content, m.timestamp, u.username
      FROM messages m
      JOIN users u ON m.user_id = u.id
      WHERE m.timestamp > NOW() - INTERVAL '30 days'
      ORDER BY m.timestamp DESC
    `);
    
    // Создание индекса для представления
    await sequelize.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_recent_messages_view_id 
      ON recent_messages_view (id)
    `);
    
    console.log('Оптимизация запросов сообщений завершена');
  } catch (error) {
    console.error('Ошибка оптимизации:', error);
  }
}

// Обновление представления можно делать раз в день
optimizeMessageQueries();