const express = require('express');
const { Chat, Message, User, ChatUser, sequelize } = require('../models');
const { Op } = require('sequelize');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// ... (остальной код остается без изменений)

// Отправить сообщение в чат
router.post('/:chatId/messages', authMiddleware, async (req, res) => {
    try {
        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({ error: 'Сообщение не может быть пустым' });
        }

        const chat = await Chat.findByPk(req.params.chatId);
        if (!chat) {
            return res.status(404).json({ error: 'Чат не найден' });
        }

        const message = await Message.create({
            chat_id: chat.id,
            user_id: req.user.id,
            content,
            timestamp: new Date()
        });

        const fullMessage = await Message.findByPk(message.id, {
            include: [{
                model: User,
                attributes: ['id', 'username']
            }]
        });

        // Send message via Socket.IO
        const io = req.app.get('io');
        io.to(chat.id).emit('new_message', fullMessage);

        res.status(201).json(fullMessage);
    } catch (err) {
        console.error('Ошибка при отправке сообщения:', err);
        res.status(500).json({ error: 'Не удалось отправить сообщение' });
    }
});

// ... (остальной код остается без изменений)

module.exports = router;