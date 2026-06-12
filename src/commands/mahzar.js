const { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('محضر')
        .setDescription('فتح محضر رسمي لوقائع وجنايات القسم'),
        
    async execute(interaction) {
        const modal = new ModalBuilder().setCustomId('modal_mahzar').setTitle('✍️ فتح محضر واقعة / أحوال');
        
        // مضمون الواقعة هو الأساس
        const details = new TextInputBuilder()
            .setCustomId('m_details')
            .setLabel("تفاصيل الواقعة أو البلاغ")
            .setPlaceholder("اكتب هنا ما تم رصده أو بلاغه بالتفصيل...")
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        // أطراف الواقعة (اختياري)
        const reporter = new TextInputBuilder()
            .setCustomId('m_reporter')
            .setLabel("الشاكي / القوة الضابطة")
            .setPlaceholder("اتركه فارغاً ليكون (وحدة المباحث)")
            .setStyle(TextInputStyle.Short)
            .setRequired(false);

        const suspect = new TextInputBuilder()
            .setCustomId('m_suspect')
            .setLabel("المشكو في حقه / المتهم")
            .setPlaceholder("اتركه فارغاً ليكون (مجهول)")
            .setStyle(TextInputStyle.Short)
            .setRequired(false);

        modal.addComponents(
            new ActionRowBuilder().addComponents(details),
            new ActionRowBuilder().addComponents(reporter),
            new ActionRowBuilder().addComponents(suspect)
        );
        
        return await interaction.showModal(modal);
    },
};