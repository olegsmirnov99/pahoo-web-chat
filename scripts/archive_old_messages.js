const { sequelize } = require('../models');
const { QueryTypes } = require('sequelize');

async function archiveOldMessages() {
    try {
        const archiveThreshold = new Date();
        archiveThreshold.setMonth(archiveThreshold.getMonth() - 6); // 6 месяцев назад

        const result = await sequelize.query(
            `UPDATE messages 
       SET is_archived = true 
       WHERE timestamp < :threshold 
       AND is_archived = false
       RETURNING id`,
            {
                replacements: { threshold: archiveThreshold },
                type: QueryTypes.UPDATE
            }
        );

        console.log(`Архивировано ${result[1].rowCount} сообщений`);
    } catch (error) {
        console.error('Ошибка архивирования:', error);
    }
}

// Запуск ежедневно через cron
archiveOldMessages();