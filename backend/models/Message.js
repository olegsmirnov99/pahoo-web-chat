module.exports = (sequelize, DataTypes) => {
    const Message = sequelize.define('Message', {
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        isArchived: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            field: 'is_archived'
        }
    }, {
        tableName: 'messages',
        timestamps: true,
        createdAt: 'timestamp',
        updatedAt: false
    });

    Message.associate = (models) => {
        Message.belongsTo(models.Chat, {
            foreignKey: 'chat_id'
        });
        Message.belongsTo(models.User, {
            foreignKey: 'user_id'
        });
    };

    return Message;
};