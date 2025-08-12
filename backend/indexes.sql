-- Индексы для таблицы messages
CREATE INDEX IF NOT EXISTS idx_messages_chat_id ON messages(chat_id);
CREATE INDEX IF NOT EXISTS idx_messages_timestamp ON messages(timestamp);
CREATE INDEX IF NOT EXISTS idx_messages_user_id ON messages(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_archived ON messages(is_archived) WHERE is_archived = true;

-- Индексы для таблицы chat_users
CREATE INDEX IF NOT EXISTS idx_chat_users_user ON chat_users(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_users_chat ON chat_users(chat_id);