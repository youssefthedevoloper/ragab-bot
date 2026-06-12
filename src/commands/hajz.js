const { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('حجز')
        .setDescription('دفتر أحوال حجز القسم والمسجونين') // تم التصحيح لـ setDescription
        .addSubcommand(sub => 
            sub.setName('إيداع')
               .setDescription('قيد وإيداع متهم جديد داخل الحجز') // تم التصحيح لـ setDescription
        )
        .addSubcommand(sub => 
            sub.setName('صرف')
               .setDescription('إخراج وصرف متهم من الحجز (للنيابة أو سرايا القسم)') // تم التصحيح لـ setDescription
        ),
        
    async execute(interaction) {
        const sub = interaction.options.getSubcommand();

        if (sub === 'إيداع') {
            const modal = new ModalBuilder().setCustomId('modal_hajz_in').setTitle('🚨 قيد وإيداع متهم بالحجز');
            
            const pName = new TextInputBuilder().setCustomId('p_name').setLabel("اسم المتهم ثنائي").setPlaceholder("مثال: علي توفيق").setStyle(TextInputStyle.Short).setRequired(true);
            const pCrime = new TextInputBuilder().setCustomId('p_crime').setLabel("الواقعة / التهمة").setPlaceholder("مثال: سرقة بالإكراه / حيازة مواد مخدرة").setStyle(TextInputStyle.Short).setRequired(true);

            modal.addComponents(
                new ActionRowBuilder().addComponents(pName),
                new ActionRowBuilder().addComponents(pCrime)
            );
            return await interaction.showModal(modal);
        }

        if (sub === 'صرف') {
            const modal = new ModalBuilder().setCustomId('modal_hajz_out').setTitle('🔓 صرف وإخراج متهم من الحجز');
            
            const pName = new TextInputBuilder().setCustomId('p_out_name').setLabel("اسم المتهم ثنائي").setStyle(TextInputStyle.Short).setRequired(true);
            const pCrime = new TextInputBuilder().setCustomId('p_out_crime').setLabel("الواقعة المحبوس عليها").setStyle(TextInputStyle.Short).setRequired(true);
            const pReason = new TextInputBuilder().setCustomId('p_out_reason').setLabel("سبب الإخراج").setPlaceholder("مثال: العرض على النيابة المسائية / إخلاء سبيله بضمان مالي").setStyle(TextInputStyle.Short).setRequired(true);

            modal.addComponents(
                new ActionRowBuilder().addComponents(pName),
                new ActionRowBuilder().addComponents(pCrime),
                new ActionRowBuilder().addComponents(pReason)
            );
            return await interaction.showModal(modal);
        }
    },
};