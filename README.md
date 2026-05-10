# 🌟 LumiiApp - Mood & Wellness Tracker

Uma aplicação moderna e completa para rastreamento de humor, bem-estar e exercícios, com sistema de gamificação, análise por IA e personalização de temas.

## ✨ Funcionalidades

### 🎯 **Principais Features**
- 📊 **Rastreamento de Humor** - Registre e visualize seus humores ao longo do tempo
- 💪 **Gerenciamento de Exercícios** - Acompanhe suas atividades físicas
- 🎯 **Sistema de Metas** - Defina e acompanhe objetivos personalizados
- 💡 **Insights Inteligentes** - Análises semanais baseadas em seus padrões
- 🏆 **Sistema de Recompensas** - Gamificação completa com níveis e pontos
- 🤖 **Análise por IA** - Insights inteligentes sobre seus padrões
- 🔔 **Notificações Inteligentes** - Lembretes contextuais e personalizados
- 🎨 **Personalização de Temas** - Interface totalmente customizável
- 🔐 **Sistema de Autenticação** - Login seguro com diferentes níveis de acesso

### 📱 **Interface & UX**
- 📱 Design responsivo e moderno com Tailwind CSS
- 🌙 Temas claro/escuro personalizáveis
- 📊 Gráficos interativos (linha, calendário, radar)
- 🎯 Dashboard com 9 abas organizadas logicamente
- 🎮 Interface gamificada com sistema de recompensas
- 💡 Insights visuais e notificações inteligentes
- 🗣️ Suporte a comandos de voz
- 📍 Recursos baseados em localização

## 🛠️ Tecnologias

### Frontend
- ⚛️ **React 18.3.1** - Interface moderna e reativa
- 🛤️ **React Router DOM 7.7.0** - Navegação SPA
- 🎨 **Tailwind CSS** - Estilização utilitária
- 📘 **TypeScript** - Tipagem estática
- 🎯 **Context API** - Gerenciamento de estado

### Backend
- 🟢 **Node.js + Express** - API RESTful
- 🍃 **MongoDB + Mongoose** - Banco de dados NoSQL
- 🔐 **JWT** - Autenticação segura
- 🛡️ **bcryptjs** - Hash de senhas
- 🔒 **Helmet + CORS** - Segurança

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+
- MongoDB (local ou Atlas)
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/lumiiapp.git
cd lumiiapp

# Instale as dependências
npm install

# Configure o ambiente (opcional - usa MongoDB local por padrão)
cp .env.example .env

# Execute o projeto completo (frontend + backend)
npm run dev

# Ou execute separadamente:
npm start          # Frontend (porta 3000)
npm run server:dev # Backend (porta 5000)
```

### Seeders (Dados de Teste)
```bash
# Adicionar usuários de teste ao MongoDB
npm run seed

# Ou gerar dados mock para frontend
npm run seed:mock
```

## 👥 Usuários de Teste

- **Admin**: `admin@lumii.com` / `admin123`
- **Moderador**: `mod@lumii.com` / `mod123`  
- **Usuário**: `user@lumii.com` / `user123`

## 📊 Estrutura do Projeto

```
lumiiapp/
├── src/                    # Frontend React
│   ├── components/         # Componentes reutilizáveis
│   │   ├── GoalSystem.js   # Sistema de metas e objetivos
│   │   ├── WeeklyInsights.js # Insights semanais inteligentes
│   │   ├── RewardSystem.js # Sistema de recompensas e gamificação
│   │   ├── Dashboard.js    # Dashboard principal com 9 abas
│   │   └── ...            # Outros componentes
│   ├── contexts/          # Context providers
│   ├── pages/             # Páginas da aplicação
│   └── types/             # Definições TypeScript
├── backend/               # Backend Node.js
│   ├── models/           # Schemas Mongoose
│   ├── routes/           # Rotas da API
│   ├── middleware/       # Middlewares customizados
│   ├── config/           # Configurações
│   └── scripts/          # Scripts utilitários
└── public/               # Assets estáticos
```

## 🌐 Deploy

Este projeto está configurado para deploy automático em:
- **Vercel** (Frontend)
- **Railway/Heroku** (Backend)
- **MongoDB Atlas** (Banco de dados)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

**Desenvolvedor**: Lucas  
**Projeto**: LumiiApp - Mood & Wellness Tracker

---

⭐ **Deixe uma estrela se este projeto te ajudou!**# lumiiapp
