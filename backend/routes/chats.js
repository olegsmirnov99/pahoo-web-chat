const express = require('express');
const { Chat, Message, User, ChatUser, sequelize } = require('../models');
const { Op } = require('sequelize');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Получить список чатов пользователя
router.get('/', authMiddleware, async (req, res) => {
    try {
        const chats = await Chat.findAll({
            include: [
                {
                    model: User,
                    as: 'participants',
                    attributes: ['id', 'username'],
                    through: { attributes: [] },
                    where: { id: req.user.id }
                },
                {
                    model: Message,
                    as: 'messages',
                    limit: 1,
                    order: [['timestamp', 'DESC']]
                }
            ],
            order: [['created_at', 'DESC']]
        });

        res.json(chats);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка загрузки чатов' });
    }
});

// Создать чат
router.post('/', authMiddleware, async (req, res) => {
    try {
        let { participants, type = 'private' } = req.body;
        if (!Array.isArray(participants)) participants = [];

        // Автор всегда в списке участников
        if (!participants.includes(req.user.id)) {
            participants.push(req.user.id);
        }

        const chat = await Chat.create({ type });
        await chat.addParticipants(participants);

        res.status(201).json(chat);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка создания чата' });
    }
});

// Получить сообщения чата
router.get('/:chatId/messages', authMiddleware, async (req, res) => {
    try {
        const { lastId } = req.query;
        const where = { chat_id: req.params.chatId };

        if (lastId) {
            where.id = { [Op.gt]: lastId };
        }

        const messages = await Message.findAll({
            where,
            include: [{
                model: User,
                attributes: ['id', 'username']
            }],
            order: [['id', 'DESC']],
            limit: 50
        });

        res.json(messages.reverse());
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка получения сообщений' });
    }
});

// Поиск по сообщениям
router.get('/:chatId/search', authMiddleware, async (req, res) => {
    try {
        const { query } = req.query;
        const messages = await sequelize.query(
            `SELECT * FROM messages 
             WHERE chat_id = :chatId 
             AND search_vector @@ to_tsquery('russian', :query)`,
            {
                replacements: { chatId: req.params.chatId, query },
                model: Message,
                mapToModel: true
            }
        );

        res.json(messages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка поиска' });
    }
});

module.exports = router;
