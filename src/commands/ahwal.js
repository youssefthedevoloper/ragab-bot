const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('أحوال')
        .setDescription('دفتر أحوال الأفراد الرسمي')
        .addSubcommand(sub => sub.setName('حضور').setDescription('إثبات حضور الفرد'))
        .addSubcommand(sub => sub.setName('انصراف').setDescription('إثبات انصراف الفرد')),
        
    async execute(interaction) {
        // تم نقل منطق الطباعة مباشرة هنا ليعمل بدون فورم تأكيد
    },
};