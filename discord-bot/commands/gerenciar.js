import { SlashCommandBuilder, PermissionFlagsBits, ChannelType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { getDatabase, saveDatabase } from '../index.js';

export default {
    data: new SlashCommandBuilder()
        .setName('gerenciar')
        .setDescription('Gerenciar configurações do sistema de tickets')
        .addSubcommand(subcommand =>
            subcommand
                .setName('painel')
                .setDescription('Enviar painel de tickets')
                .addChannelOption(option =>
                    option.setName('canal')
                        .setDescription('Canal onde o painel será enviado')
                        .addChannelTypes(ChannelType.GuildText)
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('titulo')
                        .setDescription('Título do painel')
                        .setRequired(false)
                )
                .addStringOption(option =>
                    option.setName('descricao')
                        .setDescription('Descrição do painel')
                        .setRequired(false)
                )
                .addStringOption(option =>
                    option.setName('emoji')
                        .setDescription('Emoji do botão (padrão: 🎫)')
                        .setRequired(false)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('logs')
                .setDescription('Configurar canal de logs')
                .addChannelOption(option =>
                    option.setName('canal')
                        .setDescription('Canal de logs')
                        .addChannelTypes(ChannelType.GuildText)
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('categoria')
                .setDescription('Configurar categoria dos tickets')
                .addChannelOption(option =>
                    option.setName('categoria')
                        .setDescription('Categoria onde os tickets serão criados')
                        .addChannelTypes(ChannelType.GuildCategory)
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('addstaff')
                .setDescription('Adicionar cargo de staff')
                .addRoleOption(option =>
                    option.setName('cargo')
                        .setDescription('Cargo de staff')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('removestaff')
                .setDescription('Remover cargo de staff')
                .addRoleOption(option =>
                    option.setName('cargo')
                        .setDescription('Cargo de staff')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('listarstaff')
                .setDescription('Listar cargos de staff')
        ),
    
    async execute(interaction) {
        const db = getDatabase();
        
        // Verificar se é o dono
        if (interaction.user.id !== db.owner) {
            return interaction.reply({ 
                content: '❌ Apenas o dono do bot pode usar este comando!', 
                ephemeral: true 
            });
        }
        
        const subcommand = interaction.options.getSubcommand();
        
        if (subcommand === 'painel') {
            const canal = interaction.options.getChannel('canal');
            const titulo = interaction.options.getString('titulo') || '🎫 Sistema de Tickets';
            const descricao = interaction.options.getString('descricao') || 'Clique no botão abaixo para abrir um ticket e receber suporte da nossa equipe!';
            const emoji = interaction.options.getString('emoji') || '🎫';
            
            const embed = new EmbedBuilder()
                .setTitle(titulo)
                .setDescription(descricao)
                .setColor('#0099ff')
                .setTimestamp()
                .setFooter({ text: 'Sistema de Tickets' });
            
            const button = new ButtonBuilder()
                .setCustomId('create_ticket')
                .setLabel('Abrir Ticket')
                .setEmoji(emoji)
                .setStyle(ButtonStyle.Primary);
            
            const row = new ActionRowBuilder().addComponents(button);
            
            try {
                await canal.send({ embeds: [embed], components: [row] });
                await interaction.reply({ 
                    content: `✅ Painel enviado com sucesso em ${canal}!`, 
                    ephemeral: true 
                });
            } catch (error) {
                await interaction.reply({ 
                    content: '❌ Erro ao enviar painel. Verifique se tenho permissões no canal!', 
                    ephemeral: true 
                });
            }
        }
        
        else if (subcommand === 'logs') {
            const canal = interaction.options.getChannel('canal');
            db.logChannel = canal.id;
            saveDatabase(db);
            
            await interaction.reply({ 
                content: `✅ Canal de logs configurado para ${canal}!`, 
                ephemeral: true 
            });
        }
        
        else if (subcommand === 'categoria') {
            const categoria = interaction.options.getChannel('categoria');
            db.ticketCategory = categoria.id;
            saveDatabase(db);
            
            await interaction.reply({ 
                content: `✅ Categoria de tickets configurada para ${categoria.name}!`, 
                ephemeral: true 
            });
        }
        
        else if (subcommand === 'addstaff') {
            const cargo = interaction.options.getRole('cargo');
            
            if (db.staffRoles.includes(cargo.id)) {
                return interaction.reply({ 
                    content: '❌ Este cargo já é staff!', 
                    ephemeral: true 
                });
            }
            
            db.staffRoles.push(cargo.id);
            saveDatabase(db);
            
            await interaction.reply({ 
                content: `✅ Cargo ${cargo} adicionado como staff!`, 
                ephemeral: true 
            });
        }
        
        else if (subcommand === 'removestaff') {
            const cargo = interaction.options.getRole('cargo');
            
            if (!db.staffRoles.includes(cargo.id)) {
                return interaction.reply({ 
                    content: '❌ Este cargo não é staff!', 
                    ephemeral: true 
                });
            }
            
            db.staffRoles = db.staffRoles.filter(id => id !== cargo.id);
            saveDatabase(db);
            
            await interaction.reply({ 
                content: `✅ Cargo ${cargo} removido da staff!`, 
                ephemeral: true 
            });
        }
        
        else if (subcommand === 'listarstaff') {
            if (db.staffRoles.length === 0) {
                return interaction.reply({ 
                    content: '❌ Nenhum cargo de staff configurado!', 
                    ephemeral: true 
                });
            }
            
            const cargos = db.staffRoles.map(id => `<@&${id}>`).join('\n');
            
            const embed = new EmbedBuilder()
                .setTitle('📋 Cargos de Staff')
                .setDescription(cargos)
                .setColor('#0099ff')
                .setTimestamp();
            
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
