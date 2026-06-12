const { Client, GatewayIntentBits, Collection, EmbedBuilder } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');
require('./keep-alive.js');
require('dotenv').config();

const templates = require('./utils/templates');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages
    ]
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
    }
}

client.once('ready', () => {
    console.log(`تم تشغيل البوت بنجاح باسم: ${client.user.tag}`);
});

// مصفوفة الرتب الثابتة لقسم الشرطة
const policeRanks = [
    'رئيس المباحث', 'معاون مباحث أول', 'معاون مباحث ثان', 'معاون مباحث ثالث',
    'أمين شرطة ممتاز أول', 'أمين شرطة ممتاز ثان', 'أمين شرطة ممتاز',
    'أمين شرطة أول', 'أمين شرطة ثان', 'أمين شرطة ثالث'
];

// دالة مساعدة لإرسال السجل إلى الروم المخصصة والرد على المستخدم
async function sendToLogChannel(interaction, channelId, embed, successMessage) {
    const channel = interaction.guild.channels.cache.get(channelId);
    if (!channel) {
        return await interaction.reply({ 
            content: `❌ خطأ: لم يتم العثور على الغرفة المخصصة للدفتر في السيرفر! تأكد من معرف الـ ID في ملف .env`, 
            ephemeral: true 
        });
    }
    
    try {
        await channel.send({ embeds: [embed] });
        await interaction.reply({ content: successMessage, ephemeral: true });
    } catch (error) {
        console.error(error);
        await interaction.reply({ content: `انا مصدع ومش عارف اكتب تعالى تاني كمان شوية`, ephemeral: true });
    }
}

client.on('interactionCreate', async interaction => {
    // 1. معالجة الأوامر المباشرة الفورية (Chat Input)
    if (interaction.isChatInputCommand()) {
        
        // [التشيك على غرف الأوامر]
        if (interaction.commandName === 'أحوال' && interaction.channelId !== process.env.ALLOWED_AHWAL_CHANNEL) {
            return await interaction.reply({ content: `خخخ اصطبح وقول يا صبح يا عم روح امضي في <#${process.env.ALLOWED_AHWAL_CHANNEL}> `, ephemeral: true });
        }
        if (interaction.commandName === 'حجز' && interaction.channelId !== process.env.ALLOWED_HAJZ_CHANNEL) {
            return await interaction.reply({ content: `خخخ اصطبح وقول يا صبح يا عم روح امضي في  <#${process.env.ALLOWED_HAJZ_CHANNEL}> `, ephemeral: true });
        }
        if (interaction.commandName === 'محضر' && interaction.channelId !== process.env.ALLOWED_MAHZAR_CHANNEL) {
            return await interaction.reply({ content: `خخخ اصطبح وقول يا صبح يا عم روح امضي في  <#${process.env.ALLOWED_MAHZAR_CHANNEL}> `, ephemeral: true });
        }

        // تنفيذ أمر أحوال الفوري المباشر
        if (interaction.commandName === 'أحوال') {
            const sub = interaction.options.getSubcommand();
            const userRank = interaction.member.roles.cache.find(r => policeRanks.includes(r.name))?.name || 'فرد شرطة';
            const userNickname = interaction.member.displayName;
            const data = { rank: userRank, name: userNickname };

            if (sub === 'حضور') {
                const fullText = templates.ahwalHodor(userNickname, data);
                const embed = new EmbedBuilder()
                    .setColor(0x0a2342)
                    .setTitle('📋 دفتر أحوال الأفراد | بند حضور')
                    .setDescription(`\`\`\`\n${fullText}\n\`\`\``);
                
                return await sendToLogChannel(interaction, process.env.AHWAL_CHANNEL_ID, embed, `صباح الفل يا عمنا يومك أبيض`);
            }

            if (sub === 'انصراف') {
                const fullText = templates.ahwalEnseraf(userNickname, data);
                const embed = new EmbedBuilder()
                    .setColor(0x2b2b2b)
                    .setTitle('📋 دفتر أحوال الأفراد | بند انصراف')
                    .setDescription(`\`\`\`\n${fullText}\n\`\`\``);
                
                return await sendToLogChannel(interaction, process.env.AHWAL_CHANNEL_ID, embed, `أيوة يا عم الناس اللي مروحة بيتها`);
            }
        }

        // الأوامر الأخرى التي تفتح Modals (حجز / محضر) وتأكدنا من رومتها بالأعلى
        const command = client.commands.get(interaction.commandName);
        if (!command) return;
        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'حدث خطأ أثناء تنفيذ هذا الأمر!', ephemeral: true });
        }
    }

    // 2. معالجة الـ Modals المتبقية (الحجز والمحاضر)
    if (interaction.isModalSubmit()) {
        const userRank = interaction.member.roles.cache.find(r => policeRanks.includes(r.name))?.name || 'فرد شرطة';
        const userNickname = interaction.member.displayName;

        // دفتر الحجز (إيداع)
        if (interaction.customId === 'modal_hajz_in') {
            const data = { rank: userRank, prisonerName: interaction.fields.getTextInputValue('p_name'), crime: interaction.fields.getTextInputValue('p_crime') };
            const fullText = templates.hajzIn(userNickname, data);
            const embed = new EmbedBuilder().setColor(0x8b0000).setTitle('🚨 وزارة الداخلية | دفتر أحوال الحجز (إيداع)').setDescription(`\`\`\`\n${fullText}\n\`\`\``);
            
            return await sendToLogChannel(interaction, process.env.HAJZ_CHANNEL_ID, embed, `تمام كدة تقدر تدخل المتهم الزنزانة`);
        }

        // دفتر الحجز (صرف)
        if (interaction.customId === 'modal_hajz_out') {
            const data = { rank: userRank, prisonerName: interaction.fields.getTextInputValue('p_out_name'), crime: interaction.fields.getTextInputValue('p_out_crime'), reason: interaction.fields.getTextInputValue('p_out_reason') };
            const fullText = templates.hajzOut(userNickname, data);
            const embed = new EmbedBuilder().setColor(0xd4af37).setTitle('🔓 وزارة الداخلية | دفتر أحوال الحجز (صرف ومتعلقات)').setDescription(`\`\`\`\n${fullText}\n\`\`\``);
            
            return await sendToLogChannel(interaction, process.env.HAJZ_CHANNEL_ID, embed, `تمام كدة تقدر تخرج المتهم من الزنزانة`);
        }

        // دفتر المحاضر والوقائع العام
        if (interaction.customId === 'modal_mahzar') {
            const data = { 
                rank: userRank, 
                reporter: interaction.fields.getTextInputValue('m_reporter').trim() || 'وحدة المباحث / الحق العام', 
                suspect: interaction.fields.getTextInputValue('m_suspect').trim() || 'مجهول / قيد البحث', 
                details: interaction.fields.getTextInputValue('m_details') 
            };
            
            const fullText = templates.policeReport(userNickname, data);
            const embed = new EmbedBuilder()
                .setColor(0xe67e22)
                .setTitle('✍️ وزارة الداخلية | دفتر قيد المحاضر والوقائع القانونية')
                .setDescription(`\`\`\`\n${fullText}\n\`\`\``);
            
            return await sendToLogChannel(interaction, process.env.MAHZAR_CHANNEL_ID, embed, `تمام يا باشا`);
        }
    }
});

client.login(process.env.TOKEN);