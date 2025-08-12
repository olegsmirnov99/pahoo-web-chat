module.exports = (sequelize, DataTypes) => {
    const ChatUser = sequelize.define('ChatUser', {}, {
        tableName: 'chat_users',
        timestamps: true,
        createdAt: 'joined_at',
        updatedAt: false
    });

    return ChatUser;
};