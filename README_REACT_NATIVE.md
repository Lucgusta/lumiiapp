# Lumii App - React Native

Aplicativo móvel de bem-estar mental desenvolvido em React Native.

## 🚀 Funcionalidades

- **Dashboard Personalizado**: Visão geral do progresso e bem-estar
- **Rastreador de Humor**: Registro diário do estado emocional
- **Sistema de Metas**: Definição e acompanhamento de objetivos
- **Exercícios de Mindfulness**: Meditações e técnicas de relaxamento
- **Sistema de Recompensas**: Gamificação para motivar o usuário
- **Análise com IA**: Insights personalizados sobre padrões emocionais
- **Temas Personalizáveis**: Interface adaptável às preferências
- **Notificações Push**: Lembretes e incentivos personalizados

## 📱 Plataformas Suportadas

- ✅ Android (API 21+)
- ✅ iOS (12.0+)

## 🛠️ Tecnologias

- **React Native** 0.72.6
- **React Navigation** 6.x
- **React Native Reanimated** 3.x
- **React Native Vector Icons**
- **React Native Chart Kit**
- **React Native Linear Gradient**
- **AsyncStorage**
- **Push Notifications**

## 📋 Pré-requisitos

- Node.js 16+
- npm ou yarn
- React Native CLI
- Android Studio (para Android)
- Xcode (para iOS - apenas macOS)
- JDK 11+

## 🔧 Instalação

### 1. Clone o repositório
```bash
git clone <repository-url>
cd lumiiapp
```

### 2. Instale as dependências
```bash
npm install
# ou
yarn install
```

### 3. Instale dependências iOS (apenas macOS)
```bash
cd ios
pod install
cd ..
```

### 4. Configure as variáveis de ambiente
```bash
cp env.example .env
# Edite o arquivo .env com suas configurações
```

## 🚀 Executando o App

### Android
```bash
# Inicie o Metro bundler
npm start

# Em outro terminal, execute no Android
npm run android
```

### iOS (apenas macOS)
```bash
# Inicie o Metro bundler
npm start

# Em outro terminal, execute no iOS
npm run ios
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Dashboard.js    # Dashboard principal
│   ├── MoodTracker.js  # Rastreador de humor
│   ├── GoalSystem.js   # Sistema de metas
│   └── ...
├── pages/              # Telas da aplicação
│   ├── Home.js         # Tela inicial
│   ├── Login.js        # Tela de login
│   ├── Diario.js       # Diário de humor
│   └── ...
├── contexts/           # Contextos React
│   ├── AuthContext.js  # Autenticação
│   ├── ThemeContext.js # Temas
│   └── GoalContext.js  # Metas
├── services/           # Serviços e APIs
├── utils/              # Utilitários
└── types/              # Definições de tipos
```

## 🔐 Autenticação

O app inclui sistema de login com perfis de teste:

- **Admin**: admin@lumii.com / admin123
- **Moderador**: mod@lumii.com / mod123
- **Usuário**: user@lumii.com / user123

## 🎨 Temas

- **Claro**: Interface limpa e minimalista
- **Escuro**: Modo noturno para uso noturno
- **Personalizado**: Cores e estilos configuráveis

## 📊 Funcionalidades Principais

### Dashboard
- Visão geral do progresso
- Estatísticas de humor
- Ações rápidas
- Atividade recente

### Rastreador de Humor
- Registro diário de emoções
- Gráficos de progresso
- Histórico de sentimentos

### Sistema de Metas
- Criação de objetivos
- Acompanhamento de progresso
- Notificações de lembretes

### Exercícios
- Meditações guiadas
- Técnicas de respiração
- Exercícios de mindfulness

## 🔧 Configuração de Desenvolvimento

### Android
1. Configure o Android SDK
2. Configure as variáveis de ambiente ANDROID_HOME
3. Crie um emulador ou conecte um dispositivo

### iOS
1. Instale o Xcode
2. Configure o iOS Simulator
3. Execute `pod install` na pasta ios/

## 📱 Build de Produção

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
1. Abra o projeto no Xcode
2. Configure o certificado de distribuição
3. Build para Release

## 🐛 Solução de Problemas

### Erros Comuns

1. **Metro bundler não inicia**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Erro de dependências iOS**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Erro de build Android**
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

### Logs
- **Android**: `adb logcat`
- **iOS**: Console do Xcode

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para suporte e dúvidas:
- Abra uma issue no GitHub
- Entre em contato com a equipe de desenvolvimento

## 🔄 Atualizações

- **v1.0.0**: Versão inicial React Native
- **v0.9.0**: Conversão da versão web
- **v0.8.0**: Sistema de navegação
- **v0.7.0**: Componentes base

---

**Desenvolvido com ❤️ pela equipe Lumii**
