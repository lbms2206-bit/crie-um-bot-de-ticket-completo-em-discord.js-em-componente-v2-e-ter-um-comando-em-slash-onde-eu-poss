import { Client, GatewayIntentBits, Collection, REST, Routes } from 'discord.js';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Carregar configurações
const config = JSON.parse(readFileSync(join(__dirname, 'config.json'), 'utf-8'));

// Criar cliente
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Coleção de comandos
client.commands = new Collection();

// Funções do banco de dados
export function getDatabase() {
    return JSON.parse(readFileSync(join(__dirname, 'database.json'), 'utf-8'));
}

export function saveDatabase(data) {
    writeFileSync(join(__dirname, 'database.json'), JSON.stringify(data, null, 2));
}

// Importar comandos
import setOwnerCommand from './commands/setowner.js';
import ticketCommand from './commands/ticket.js';
import gerenciarCommand from './commands/gerenciar.js';

const commands = [setOwnerCommand, ticketCommand, gerenciarCommand];

// Registrar comandos
commands.forEach(command => {
    client.commands.set(command.data.name, command);
});

// Evento: Bot pronto
client.once('ready', async () => {
    console.log(`✅ Bot online como ${client.user.tag}`);
    
    // Registrar comandos slash
    const rest = new REST({ version: '10' }).setToken(config.token);
    
    try {
        console.log('🔄 Registrando comandos slash...');
        
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commands.map(cmd => cmd.data.toJSON()) }
        );
        
        console.log('✅ Comandos registrados com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao registrar comandos:', error);
    }
});

// Evento: Interação (comandos e botões)
client.on('interactionCreate', async interaction => {
    if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        
        if (!command) return;
        
        try {
            await command.execute(interaction, client);
        } catch (error) {
            console.error('Erro ao executar comando:', error);
            const reply = { content: '❌ Ocorreu um erro ao executar este comando!', ephemeral: true };
            
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(reply);
            } else {
                await interaction.reply(reply);
            }
        }
    } else if (interaction.isButton()) {
        // Importar handlers de botões
        const { handleTicketButton } = await import('./handlers/buttonHandler.js');
        await handleTicketButton(interaction, client);
    }
});

// Login
client.login(config.token);
