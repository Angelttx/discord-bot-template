// Discord Bot Template
// By Geir 3.0

const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const config = require('./config.json');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ]
});

client.on('ready', () => {
    console.log(`🤖 Bot is online as ${client.user.tag}!`);
    client.user.setActivity('!help');
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    
    const prefix = config.prefix;
    
    if (!message.content.startsWith(prefix)) return;
    
    const args = message.content.slice(prefix.length).split(' ');
    const command = args.shift().toLowerCase();
    
    switch(command) {
        case 'help':
            const embed = new EmbedBuilder()
                .setColor(0x00ff00)
                .setTitle('📚 Bot Commands')
                .addFields(
                    { name: '!ping', value: 'Check bot latency' },
                    { name: '!server', value: 'Server info' },
                    { name: '!user', value: 'User info' },
                    { name: '!kick', value: 'Kick a user (mod)' },
                    { name: '!ban', value: 'Ban a user (mod)' }
                );
            message.reply({ embeds: [embed] });
            break;
            
        case 'ping':
            message.reply(`🏓 Pong! Latency: ${client.ws.ping}ms`);
            break;
            
        case 'server':
            message.reply(`📊 Server: ${message.guild.name}\nMembers: ${message.guild.memberCount}`);
            break;
            
        case 'user':
            message.reply(`👤 User: ${message.author.username}\nID: ${message.author.id}`);
            break;
    }
});

client.login(config.token);

module.exports = client;
