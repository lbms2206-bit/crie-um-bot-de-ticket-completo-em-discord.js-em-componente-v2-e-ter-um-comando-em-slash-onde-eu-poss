# 🚀 Guia Rápido - Bot de Tickets

## ⚡ Início Rápido (3 passos)

### 1️⃣ Instalar
```bash
cd discord-bot
npm install
```

### 2️⃣ Configurar Token
Edite [`config.json`](config.json) e coloque seu token:
```json
{
  "token": "SEU_TOKEN_DO_BOT_AQUI"
}
```

### 3️⃣ Iniciar
```bash
npm start
```

## 🎯 Configuração no Discord (5 comandos)

Execute estes comandos **em ordem** no seu servidor:

```
1. /setdono senha: minhasenha123
2. /gerenciar categoria categoria: Tickets
3. /gerenciar logs canal: #logs-tickets
4. /gerenciar addstaff cargo: @Suporte
5. /gerenciar painel canal: #abrir-ticket
```

✅ **Pronto!** Seu sistema de tickets está funcionando!

## 📋 Comandos Principais

### Para o Dono
- `/setdono` - Define/transfere propriedade do bot
- `/gerenciar painel` - Envia painel de tickets
- `/gerenciar categoria` - Define onde criar tickets
- `/gerenciar logs` - Define canal de logs
- `/gerenciar addstaff` - Adiciona cargo de staff
- `/gerenciar removestaff` - Remove cargo de staff
- `/gerenciar listarstaff` - Lista cargos de staff

### Para Staff
- `/ticket fechar` - Fecha ticket
- `/ticket adicionar` - Adiciona usuário
- `/ticket remover` - Remove usuário
- `/ticket renomear` - Renomeia ticket

### Para Usuários
- Clicar no botão "Abrir Ticket" no painel
- `/ticket fechar` - Fecha próprio ticket

## 🎨 Personalizar Painel

```
/gerenciar painel 
  canal: #abrir-ticket
  titulo: 🎫 Suporte 24/7
  descricao: Precisa de ajuda? Clique abaixo!
  emoji: 🆘
```

## 🔐 Permissões do Bot

Ao convidar o bot, marque:
- ✅ Gerenciar Canais
- ✅ Ver Canais  
- ✅ Enviar Mensagens
- ✅ Gerenciar Mensagens
- ✅ Usar Comandos de Aplicação

## ❓ Problemas Comuns

**Bot não responde:**
- Verifique se o token está correto em [`config.json`](config.json)
- Confirme que o bot está online

**Não cria tickets:**
- Use `/gerenciar categoria` primeiro
- Verifique permissões do bot na categoria

**Comandos não aparecem:**
- Aguarde até 1 hora (cache do Discord)
- Reinicie o Discord
- Verifique se o bot tem permissão de comandos slash

## 📁 Arquivos Importantes

- [`config.json`](config.json) - Token do bot (EDITE AQUI)
- [`database.json`](database.json) - Dados salvos (auto-gerado)
- [`index.js`](index.js) - Código principal
- [`README.md`](README.md) - Documentação completa

## 💡 Dicas

1. **Backup**: Faça backup do `database.json` regularmente
2. **Segurança**: Nunca compartilhe seu token ou senha
3. **Staff**: Adicione múltiplos cargos de staff
4. **Logs**: Configure logs para monitorar tickets
5. **Categoria**: Crie uma categoria exclusiva para tickets

## 🎯 Fluxo de Uso

```
Usuário clica no botão
    ↓
Bot cria canal privado
    ↓
Staff é notificado
    ↓
Conversa acontece
    ↓
Ticket é fechado
    ↓
Canal é deletado
    ↓
Log é registrado
```

## 📞 Estrutura de Permissões

**Dono do Bot:**
- ✅ Todos os comandos
- ✅ Configurar tudo

**Staff:**
- ✅ Ver todos os tickets
- ✅ Gerenciar tickets
- ✅ Adicionar/remover usuários

**Usuário:**
- ✅ Abrir 1 ticket
- ✅ Ver apenas seu ticket
- ✅ Fechar próprio ticket

## 🚀 Próximos Passos

Após configurar, você pode:
1. Personalizar cores dos embeds no código
2. Adicionar mais comandos
3. Integrar com outros sistemas
4. Criar categorias diferentes para tipos de ticket
5. Adicionar sistema de avaliação

---

**Precisa de ajuda?** Leia o [`README.md`](README.md) completo!
