import { ChannelType, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { getDatabase, saveDatabase } from '../index.js';

export async function handleTicketButton(interaction, client) {
    if (interaction.customId === 'create_ticket') {
        const db = getDatabase();
        
        // Verificar se já tem um ticket aberto
        if (db.tickets[interaction.user.id]) {
            const existingChannel = interaction.guild.channels.cache.get(db.tickets[interaction.user.id].channelId);
            if (existingChannel) {
                return interaction.reply({ 
                    content: `❌ Você já tem um ticket aberto: ${existingChannel}`, 
                    ephemeral: true 
                });
            } else {
                // Canal não existe mais, remover do banco
                delete db.tickets[interaction.user.id];
                saveDatabase(db);
            }
        }
        
        // Verificar se a categoria está configurada
        if (!db.ticketCategory) {
            return interaction.reply({ 
                content: '❌ Sistema de tickets não configurado! Entre em contato com um administrador.', 
                ephemeral: true 
            });
        }
        
        await interaction.reply({ 
            content: '🎫 Criando seu ticket...', 
            ephemeral: true 
        });
        
        try {
            // Incrementar contador
            db.ticketCounter++;
            const ticketNumber = db.ticketCounter;
            
            // Criar canal
            const channel = await interaction.guild.channels.create({
                name: `ticket-${ticketNumber}`,
                type: ChannelType.GuildText,
                parent: db.ticketCategory,
                permissionOverwrites: [
                    {
                        id: interaction.guild.id,
                        deny: [PermissionFlagsBits.ViewChannel]
                    },
                    {
                        id: interaction.user.id,
                        allow: [
                            PermissionFlagsBits.ViewChannel,
                            PermissionFlagsBits.SendMessages,
                            PermissionFlagsBits.ReadMessageHistory,
                            PermissionFlagsBits.AttachFiles,
                            PermissionFlagsBits.EmbedLinks
                        ]
                    },
                    {
                        id: client.user.id,
                        allow: [
                            PermissionFlagsBits.ViewChannel,
                            PermissionFlagsBits.SendMessages,
                            PermissionFlagsBits.ReadMessageHistory,
                            PermissionFlagsBits.ManageChannels
                        ]
                    }
                ]
            });
            
            // Adicionar permissões para staff
            for (const roleId of db.staffRoles) {
                await channel.permissionOverwrites.create(roleId, {
                    ViewChannel: true,
                    SendMessages: true,
                    ReadMessageHistory: true
                });
            }
            
            // Salvar no banco
            db.tickets[interaction.user.id] = {
                channelId: channel.id,
                userId: interaction.user.id,
                ticketNumber: ticketNumber,
                createdAt: Date.now()
            };
            saveDatabase(db);
            
            // Embed de boas-vindas
            const embed = new EmbedBuilder()
                .setTitle(`🎫 Ticket #${ticketNumber}`)
                .setDescription(`Olá ${interaction.user}, bem-vindo ao seu ticket!\n\nDescreva seu problema ou dúvida e nossa equipe irá atendê-lo em breve.`)
                .setColor('#0099ff')
                .setTimestamp()
                .setFooter({ text: 'Sistema de Tickets' });
            
            const closeButton = new ButtonBuilder()
                .setCustomId('close_ticket')
                .setLabel('Fechar Ticket')
                .setEmoji('🔒')
                .setStyle(ButtonStyle.Danger);
            
            const row = new ActionRowBuilder().addComponents(closeButton);
            
            await channel.send({ 
                content: `${interaction.user} ${db.staffRoles.map(id => `<@&${id}>`).join(' ')}`,
                embeds: [embed], 
                components: [row] 
            });
            
            // Log de criação
            if (db.logChannel) {
                const logChannel = interaction.guild.channels.cache.get(db.logChannel);
                if (logChannel) {
                    const logEmbed = new EmbedBuilder()
                        .setTitle('🎫 Novo Ticket Criado')
                        .addFields(
                            { name: 'Ticket', value: `${channel}`, inline: true },
                            { name: 'Usuário', value: `${interaction.user}`, inline: true },
                            { name: 'Número', value: `#${ticketNumber}`, inline: true }
                        )
                        .setColor('#00ff00')
                        .setTimestamp();
                    
                    await logChannel.send({ embeds: [logEmbed] });
                }
            }
            
            await interaction.editReply({ 
                content: `✅ Ticket criado com sucesso! ${channel}` 
            });
            
        } catch (error) {
            console.error('Erro ao criar ticket:', error);
            await interaction.editReply({ 
                content: '❌ Erro ao criar ticket! Verifique as permissões do bot.' 
            });
        }
    }
    
    else if (interaction.customId === 'close_ticket') {
        const db = getDatabase();
        
        // Verificar se o canal é um ticket
        const ticketData = Object.values(db.tickets).find(t => t.channelId === interaction.channel.id);
        
        if (!ticketData) {
            return interaction.reply({ 
                content: '❌ Este não é um canal de ticket válido!', 
                ephemeral: true 
            });
        }
        
        // Verificar permissões
        const isOwner = interaction.user.id === db.owner;
        const isStaff = interaction.member.roles.cache.some(role => db.staffRoles.includes(role.id));
        const isTicketOwner = ticketData.userId === interaction.user.id;
        
        if (!isOwner && !isStaff && !isTicketOwner) {
            return interaction.reply({ 
                content: '❌ Você não tem permissão para fechar este ticket!', 
                ephemeral: true 
            });
        }
        
        await interaction.reply('🔒 Fechando ticket em 5 segundos...');
        
        // Log do fechamento
        if (db.logChannel) {
            const logChannel = interaction.guild.channels.cache.get(db.logChannel);
            if (logChannel) {
                const embed = new EmbedBuilder()
                    .setTitle('🔒 Ticket Fechado')
                    .addFields(
                        { name: 'Ticket', value: `#${ticketData.ticketNumber}`, inline: true },
                        { name: 'Fechado por', value: `${interaction.user}`, inline: true },
                        { name: 'Usuário', value: `<@${ticketData.userId}>`, inline: true }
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
}
