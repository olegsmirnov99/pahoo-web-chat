module.exports = (sequelize, DataTypes) => {
    const Chat = sequelize.define('Chat', {
        type: {
        type: DataTypes.ENUM('private', 'group', 'channel'),
        allowNull: false,
        defaultValue: 'private'
        }
    },{
        tableName: 'chats',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false
    });

        Chat.associate = (models) => {

            Chat.belongsToMany(models.User, {
            through: models.ChatUser,
            foreignKey: 'chat_id',
            otherKey: 'user_id',
            as: 'participants'
        });


        Chat.belongsToMany(models.User, {
            through: models.ChatUser,
            foreignKey: 'chat_id',
            otherKey: 'user_id',
            as: 'members'
        });

        Chat.hasMany(models.Message, {
            foreignKey: 'chat_id',
            as: 'messages'
        });
    };

    return Chat;
};
