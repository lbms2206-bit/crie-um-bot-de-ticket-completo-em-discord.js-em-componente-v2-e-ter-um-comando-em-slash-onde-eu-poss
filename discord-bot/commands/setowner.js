import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { getDatabase, saveDatabase } from '../index.js';

export default {
    data: new SlashCommandBuilder()
        .setName('setdono')
        .setDescription('Define o dono do bot com uma senha')
        .addStringOption(option =>
            option.setName('senha')
                .setDescription('Senha para se tornar dono')
                .setRequired(true)
        ),
    
    async execute(interaction) {
        const senha = interaction.options.getString('senha');
        const db = getDatabase();
        
        // Se já existe um dono
        if (db.owner) {
            // Verificar se é o dono atual tentando mudar a senha
            if (interaction.user.id === db.owner) {
                db.ownerPassword = senha;
                saveDatabase(db);
                return interaction.reply({ 
                    content: '✅ Senha atualizada com sucesso!', 
                    ephemeral: true 
                });
            }
            
            // Verificar se a senha está correta
            if (senha !== db.ownerPassword) {
                return interaction.reply({ 
                    content: '❌ Senha incorreta!', 
                    ephemeral: true 
                });
            }
            
            // Senha correta, transferir propriedade
            db.owner = interaction.user.id;
            saveDatabase(db);
            return interaction.reply({ 
                content: '✅ Você agora é o dono do bot!', 
                ephemeral: true 
            });
        }
        
        // Primeiro dono sendo definido
        db.owner = interaction.user.id;
        db.ownerPassword = senha;
        saveDatabase(db);
        
        await interaction.reply({ 
            content: '✅ Você foi definido como dono do bot! Use esta senha para transferir a propriedade no futuro.', 
            ephemeral: true 
        });
    }
};
