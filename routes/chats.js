const express = require('express');
const { Chat, Message, User } = require('../models');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Создать чат
router.post('/', authMiddleware, async (req, res) => {
    const { participants, type = 'private' } = req.body;

    const chat = await Chat.create({ type });
    await chat.addParticipants(participants);

    res.status(201).json(chat);
});

// Получить сообщения
router.get('/:chatId/messages', authMiddleware, async (req, res) => {
    const { lastId } = req.query;
    const messages = await Message.findAll({
        where: {
            chat_id: req.params.chatId,
            ...(lastId && { id: { [Op.gt]: lastId } })
        },
        include: [{
            model: User,
            attributes: ['id', 'username']
        }],
        order: [['id', 'DESC']],
        limit: 50
    });

    res.json(messages.reverse());
});

// Поиск по сообщениям
router.get('/:chatId/search', authMiddleware, async (req, res) => {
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
});

module.exports = router;