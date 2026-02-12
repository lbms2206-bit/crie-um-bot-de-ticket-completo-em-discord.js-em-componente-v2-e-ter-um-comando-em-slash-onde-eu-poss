import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';
import { getDatabase, saveDatabase } from '../index.js';

export default {
    data: new SlashCommandBuilder()
        .setName('ticket')
        .setDescription('Comandos de gerenciamento de tickets')
        .addSubcommand(subcommand =>
            subcommand
                .setName('fechar')
                .setDescription('Fechar o ticket atual')
                .addStringOption(option =>
                    option.setName('motivo')
                        .setDescription('Motivo do fechamento')
                        .setRequired(false)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('adicionar')
                .setDescription('Adicionar usuário ao ticket')
                .addUserOption(option =>
                    option.setName('usuario')
                        .setDescription('Usuário para adicionar')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('remover')
                .setDescription('Remover usuário do ticket')
                .addUserOption(option =>
                    option.setName('usuario')
                        .setDescription('Usuário para remover')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('renomear')
                .setDescription('Renomear o ticket')
                .addStringOption(option =>
                    option.setName('nome')
                        .setDescription('Novo nome do ticket')
                        .setRequired(true)
                )
        ),
    
    async execute(interaction) {
        const db = getDatabase();
        const subcommand = interaction.options.getSubcommand();
        
        // Verificar se o canal é um ticket
        const ticketData = Object.values(db.tickets).find(t => t.channelId === interaction.channel.id);
        
        if (!ticketData) {
            return interaction.reply({ 
                content: '❌ Este comando só pode ser usado em canais de ticket!', 
                ephemeral: true 
            });
        }
        
        // Verificar permissões (dono ou staff)
        const isOwner = interaction.user.id === db.owner;
        const isStaff = interaction.member.roles.cache.some(role => db.staffRoles.includes(role.id));
        const isTicketOwner = ticketData.userId === interaction.user.id;
        
        if (subcommand === 'fechar') {
            if (!isOwner && !isStaff && !isTicketOwner) {
                return interaction.reply({ 
                    content: '❌ Você não tem permissão para fechar este ticket!', 
                    ephemeral: true 
                });
            }
            
            const motivo = interaction.options.getString('motivo') || 'Sem motivo especificado';
            
            await interaction.reply('🔒 Fechando ticket...');
            
            // Log do fechamento
            if (db.logChannel) {
                const logChannel = interaction.guild.channels.cache.get(db.logChannel);
                if (logChannel) {
                    const embed = new EmbedBuilder()
                        .setTitle('🔒 Ticket Fechado')
                        .addFields(
                            { name: 'Ticket', value: `<#${interaction.channel.id}>`, inline: true },
                            { name: 'Fechado por', value: `${interaction.user}`, inline: true },
                            { name: 'Usuário', value: `<@${ticketData.userId}>`, inline: true },
                            { name: 'Motivo', value: motivo }
                        )
                        .setColor('#ff0000')
                        .setTimestamp();
                    
                    await logChannel.send({ embeds: [embed] });
                }
            }
            
            // Remover do banco de dados
            delete db.tickets[ticketData.userId];
            saveDatabase(db);
            
            // Deletar canal após 5 segundos
            setTimeout(async () => {
                try {
                    await interaction.channel.delete();
                } catch (error) {
                    console.error('Erro ao deletar canal:', error);
                }
            }, 5000);
        }
        
        else if (subcommand === 'adicionar') {
            if (!isOwner && !isStaff) {
                return interaction.reply({ 
                    content: '❌ Apenas staff pode adicionar usuários!', 
                    ephemeral: true 
                });
            }
            
            const usuario = interaction.options.getUser('usuario');
            
            try {
                await interaction.channel.permissionOverwrites.create(usuario, {
                    ViewChannel: true,
                    SendMessages: true,
                    ReadMessageHistory: true
                });
                
                await interaction.reply(`✅ ${usuario} foi adicionado ao ticket!`);
            } catch (error) {
                await interaction.reply({ 
                    content: '❌ Erro ao adicionar usuário!', 
                    ephemeral: true 
                });
            }
        }
        
        else if (subcommand === 'remover') {
            if (!isOwner && !isStaff) {
                return interaction.reply({ 
                    content: '❌ Apenas staff pode remover usuários!', 
                    ephemeral: true 
                });
            }
            
            const usuario = interaction.options.getUser('usuario');
            
            if (usuario.id === ticketData.userId) {
                return interaction.reply({ 
                    content: '❌ Você não pode remover o dono do ticket!', 
                    ephemeral: true 
                });
            }
            
            try {
                await interaction.channel.permissionOverwrites.delete(usuario);
                await interaction.reply(`✅ ${usuario} foi removido do ticket!`);
            } catch (error) {
                await interaction.reply({ 
                    content: '❌ Erro ao remover usuário!', 
                    ephemeral: true 
                });
            }
        }
        
        else if (subcommand === 'renomear') {
            if (!isOwner && !isStaff) {
                return interaction.reply({ 
                    content: '❌ Apenas staff pode renomear tickets!', 
                    ephemeral: true 
                });
            }
            
            const novoNome = interaction.options.getString('nome');
            
            try {
                await interaction.channel.setName(novoNome);
                await interaction.reply(`✅ Ticket renomeado para **${novoNome}**!`);
            } catch (error) {
                await interaction.reply({ 
                    content: '❌ Erro ao renomear ticket!', 
                    ephemeral: true 
                });
            }
        }
    }
};
