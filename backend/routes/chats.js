const express = require('express');
const { Chat, Message, User, ChatUser, sequelize } = require('../models');
const { Op } = require('sequelize');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

Chat.prototype.addParticipants = async function(userIds, options = {}) {
    await ChatUser.bulkCreate(
        userIds.map(userId => ({
            chat_id: this.id,
            user_id: userId
        })),
        { transaction: options.transaction }
    );
};

function getChatName(chat, currentUserId) {
    if (chat.type === 'private') {
        
        const participants = chat.participants || [];
        const otherUser = participants.find(p => p.id !== currentUserId);
        return otherUser ? otherUser.username : 'Приватный чат';
    }
    if (chat.type === 'group') return chat.title || `Группа #${chat.id}`;
    if (chat.type === 'channel') return chat.title || `Канал #${chat.id}`;
    return 'Чат';
}

// Получить список чатов пользователя
router.get('/', authMiddleware, async (req, res) => {
    try {
        const chats = await Chat.findAll({
            include: [
                {
                    model: User,
                    as: 'members',
                    attributes: [],
                    through: { attributes: [] },
                    where: { id: req.user.id },
                    required: true
                },
                {
                    model: User,
                    as: 'participants',
                    attributes: ['id', 'username'],
                    through: { attributes: [] },
                    required: false
                },
                {
                    model: Message,
                    as: 'messages',
                    limit: 1,
                    order: [['timestamp', 'DESC']]
                }
            ],
            order: [['created_at', 'DESC']],
            distinct: true
        });

        const chatsWithNames = chats.map(chat => {
            let name = getChatName(chat, req.user.id);
            console.log(chat);
            return {
                ...chat.toJSON(),
                name
            };
        });

        res.json(chatsWithNames);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка загрузки чатов' });
    }
});

// Создать чат
router.post('/', authMiddleware, async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        let { participants = [], type = 'private' } = req.body;
        
        // Валидация типа чата
        if (!['private', 'group', 'channel'].includes(type)) {
            await transaction.rollback();
            return res.status(400).json({ error: 'Неверный тип чата' });
        }
        
        // Для приватного чата должно быть ровно 2 участника
        if (type === 'private' && participants.length !== 1) {
            await transaction.rollback();
            return res.status(400).json({ error: 'Приватный чат требует ровно двух участников' });
        }
        
        if(participants[0] === req.user.id){
            return res.status(400).json({ error: 'Нельзя создать чат с самим собой' })
        }

        // Добавляем создателя в участники
        participants = [...new Set([...participants, req.user.id])];
        
        // Проверяем существование пользователей
        const users = await User.findAll({
            where: { id: participants },
            transaction
        });
        
        if (users.length !== participants.length) {
            await transaction.rollback();
            return res.status(404).json({ error: 'Один или несколько пользователей не найдены' });
        }
        
        // Создаем чат
        const chatData = { type };
        if (type !== 'private') {
            chatData.title = title || `Новый ${type}`;
        }
        const chat = await Chat.create(chatData, { transaction });
        await chat.addParticipants(participants, { transaction });
        
        // Возвращаем чат с участниками
        const createdChat = await Chat.findByPk(chat.id, {
            include: [{
                model: User,
                as: 'participants',
                attributes: ['id', 'username'],
                through: { attributes: [] }
            }],
            transaction
        });

        let name = getChatName(createdChat, req.user.id);

        console.log('Участники чата:', createdChat.participants.map(u => u.username));

        const result = {
            ...createdChat.toJSON(),
            name
        };
        
        await transaction.commit();
        res.status(201).json(result);
    } catch (err) {
        await transaction.rollback();
        console.error('Ошибка создания чата:', err);
        res.status(500).json({ 
            error: 'Ошибка создания чата', 
            details: err.message 
        });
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

        const formattedMessages = messages.reverse().map(msg => ({
        id: msg.id,
        text: msg.content,                     // для фронтенда
        sender: msg.user_id === req.user.id ? 'user' : 'other',
        time: msg.timestamp,
        username: msg.User.username
        }));

        res.json(formattedMessages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка получения сообщений' });
    }
});

// Отправить сообщение в чат
router.post('/:chatId/messages', authMiddleware, async (req, res) => {
    try {
        const { content } = req.body;

        if (!content || content.trim() === '') {
            return res.status(400).json({ error: 'Сообщение не может быть пустым' });
        }

        // Проверяем, что чат существует
        const chat = await Chat.findByPk(req.params.chatId);
        if (!chat) {
            return res.status(404).json({ error: 'Чат не найден' });
        }

        // Создаём сообщение
        const message = await Message.create({
            chat_id: chat.id,
            user_id: req.user.id,
            content,
            timestamp: new Date()
        });

        // Загружаем сообщение вместе с автором
        const fullMessage = await Message.findByPk(message.id, {
            include: [{
                model: User,
                attributes: ['id', 'username']
            }]
        });

        res.status(201).json(fullMessage);
    } catch (err) {
        console.error('Ошибка при отправке сообщения:', err);
        res.status(500).json({ error: 'Не удалось отправить сообщение' });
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
