# 🎫 Bot de Tickets Discord - Sistema Completo

Bot completo de tickets para Discord com Discord.js v14, usando componentes v2 (botões e comandos slash).

## 📋 Funcionalidades

### ✨ Sistema de Tickets
- ✅ Criação de tickets via botão
- ✅ Painel personalizável (título, descrição, emoji)
- ✅ Numeração automática de tickets
- ✅ Permissões automáticas (usuário + staff)
- ✅ Botão de fechar ticket integrado

### 🛠️ Comandos de Gerenciamento

#### `/setdono <senha>`
Define o dono do bot com uma senha personalizada. O primeiro a usar se torna dono.

#### `/gerenciar`
Comando principal de configuração (apenas para o dono):

- **`/gerenciar painel`** - Envia o painel de tickets
  - `canal`: Canal onde enviar
  - `titulo`: Título personalizado (opcional)
  - `descricao`: Descrição personalizada (opcional)
  - `emoji`: Emoji do botão (opcional)

- **`/gerenciar logs`** - Configura canal de logs
  - `canal`: Canal para logs

- **`/gerenciar categoria`** - Define categoria dos tickets
  - `categoria`: Categoria onde criar tickets

- **`/gerenciar addstaff`** - Adiciona cargo de staff
  - `cargo`: Cargo com acesso aos tickets

- **`/gerenciar removestaff`** - Remove cargo de staff
  - `cargo`: Cargo a remover

- **`/gerenciar listarstaff`** - Lista cargos de staff

#### `/ticket`
Comandos de gerenciamento de tickets (staff/dono/dono do ticket):

- **`/ticket fechar`** - Fecha o ticket atual
  - `motivo`: Motivo do fechamento (opcional)

- **`/ticket adicionar`** - Adiciona usuário ao ticket
  - `usuario`: Usuário a adicionar

- **`/ticket remover`** - Remove usuário do ticket
  - `usuario`: Usuário a remover

- **`/ticket renomear`** - Renomeia o ticket
  - `nome`: Novo nome

### 📊 Sistema de Logs
- Log de criação de tickets
- Log de fechamento de tickets
- Informações detalhadas (usuário, staff, motivo)

## 🚀 Instalação

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Token
Edite o arquivo `config.json` e adicione o token do seu bot:
```json
{
  "token": "SEU_TOKEN_AQUI"
}
```

### 3. Iniciar o Bot
```bash
npm start
```

## 📝 Como Usar

### Configuração Inicial

1. **Definir Dono**
   ```
   /setdono senha: minhasenha123
   ```

2. **Configurar Categoria**
   ```
   /gerenciar categoria categoria: Tickets
   ```

3. **Configurar Logs (opcional)**
   ```
   /gerenciar logs canal: #logs-tickets
   ```

4. **Adicionar Staff**
   ```
   /gerenciar addstaff cargo: @Suporte
   /gerenciar addstaff cargo: @Moderador
   ```

5. **Enviar Painel**
   ```
   /gerenciar painel canal: #abrir-ticket
   ```

### Uso Diário

**Usuários:**
- Clicam no botão "Abrir Ticket" no painel
- Descrevem seu problema no ticket criado
- Podem fechar o próprio ticket

**Staff:**
- Recebem notificação quando ticket é criado
- Podem adicionar/remover usuários
- Podem renomear e fechar tickets
- Veem todos os tickets na categoria

## 🔐 Permissões Necessárias

O bot precisa das seguintes permissões:
- ✅ Gerenciar Canais
- ✅ Ver Canais
- ✅ Enviar Mensagens
- ✅ Gerenciar Mensagens
- ✅ Incorporar Links
- ✅ Anexar Arquivos
- ✅ Ler Histórico de Mensagens
- ✅ Usar Comandos de Aplicação

## 📁 Estrutura de Arquivos

```
discord-bot/
├── commands/
│   ├── setowner.js      # Comando /setdono
│   ├── gerenciar.js     # Comando /gerenciar
│   └── ticket.js        # Comando /ticket
├── handlers/
│   └── buttonHandler.js # Handler de botões
├── config.json          # Token do bot
├── database.json        # Banco de dados (auto-gerado)
├── index.js             # Arquivo principal
├── package.json         # Dependências
└── README.md            # Este arquivo
```

## 💾 Banco de Dados

O bot usa um arquivo JSON simples (`database.json`) para armazenar:
- ID do dono e senha
- Categoria de tickets
- Canal de logs
- Cargos de staff
- Tickets ativos
- Contador de tickets

## 🎨 Personalização

Você pode personalizar:
- Cores dos embeds (edite os arquivos de comando)
- Mensagens do bot
- Emojis dos botões
- Título e descrição do painel

## ⚠️ Notas Importantes

- Apenas o dono pode usar `/gerenciar`
- Staff pode gerenciar todos os tickets
- Usuários podem fechar apenas seus próprios tickets
- Tickets são deletados 5 segundos após fechamento
- Um usuário só pode ter 1 ticket aberto por vez

## 🐛 Solução de Problemas

**Bot não responde aos comandos:**
- Verifique se o token está correto
- Confirme que o bot tem permissões de comandos slash

**Não consegue criar tickets:**
- Configure a categoria com `/gerenciar categoria`
- Verifique permissões do bot na categoria

**Logs não aparecem:**
- Configure o canal de logs com `/gerenciar logs`
- Verifique se o bot pode enviar mensagens no canal

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente.

## 🤝 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.
