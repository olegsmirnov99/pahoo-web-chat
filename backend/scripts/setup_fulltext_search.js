const { sequelize } = require('../models');

async function setupFullTextSearch() {
    try {
        // Добавление столбца для поиска (если не существует)
        await sequelize.query(`
      ALTER TABLE messages 
      ADD COLUMN IF NOT EXISTS search_vector TSVECTOR
    `);

        // Создание функции обновления
        await sequelize.query(`
      CREATE OR REPLACE FUNCTION messages_search_vector_update() RETURNS trigger AS $$
      BEGIN
        NEW.search_vector = to_tsvector('russian', COALESCE(NEW.content, ''));
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql
    `);

        // Создание триггера
        await sequelize.query(`
      CREATE TRIGGER messages_tsvector_update BEFORE INSERT OR UPDATE
      ON messages FOR EACH ROW EXECUTE FUNCTION messages_search_vector_update()
    `);

        // Создание индекса
        await sequelize.query(`
      CREATE INDEX IF NOT EXISTS idx_messages_search 
      ON messages USING GIN(search_vector)
    `);

        console.log('Настройка полнотекстового поиска завершена');
    } catch (error) {
        console.error('Ошибка настройки поиска:', error);
    }
}

setupFullTextSearch();