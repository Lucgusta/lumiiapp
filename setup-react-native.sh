#!/bin/bash

echo "🚀 Configurando Lumii App - React Native"
echo "========================================"

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale o Node.js 16+ primeiro."
    exit 1
fi

# Verificar versão do Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js versão 16+ é necessária. Versão atual: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) encontrado"

# Verificar se o npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Por favor, instale o npm primeiro."
    exit 1
fi

echo "✅ npm $(npm -v) encontrado"

# Verificar se o React Native CLI está instalado
if ! command -v npx &> /dev/null; then
    echo "❌ npx não encontrado. Por favor, instale o npx primeiro."
    exit 1
fi

echo "✅ npx encontrado"

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências"
    exit 1
fi

echo "✅ Dependências instaladas com sucesso"

# Verificar se estamos no macOS para iOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 macOS detectado - Configurando iOS..."
    
    # Verificar se o CocoaPods está instalado
    if ! command -v pod &> /dev/null; then
        echo "⚠️  CocoaPods não encontrado. Instalando..."
        sudo gem install cocoapods
    fi
    
    echo "📱 Instalando dependências iOS..."
    cd ios
    pod install
    cd ..
    
    if [ $? -ne 0 ]; then
        echo "❌ Erro ao instalar dependências iOS"
        exit 1
    fi
    
    echo "✅ Dependências iOS instaladas"
else
    echo "🤖 Sistema não-macOS detectado - Pulando configuração iOS"
fi

# Verificar se o Android SDK está configurado
if [ -n "$ANDROID_HOME" ]; then
    echo "✅ ANDROID_HOME configurado: $ANDROID_HOME"
else
    echo "⚠️  ANDROID_HOME não configurado. Configure para desenvolvimento Android."
fi

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    echo "📝 Criando arquivo .env..."
    cp env.example .env
    echo "✅ Arquivo .env criado. Configure suas variáveis de ambiente."
fi

echo ""
echo "🎉 Setup concluído com sucesso!"
echo ""
echo "📱 Para executar o app:"
echo "   Android: npm run android"
echo "   iOS:     npm run ios"
echo "   Metro:   npm start"
echo ""
echo "📚 Consulte o README_REACT_NATIVE.md para mais informações."
echo ""
echo "🔧 Próximos passos:"
echo "   1. Configure suas variáveis de ambiente no arquivo .env"
echo "   2. Para Android: Configure o Android SDK e crie um emulador"
echo "   3. Para iOS: Abra o projeto no Xcode (apenas macOS)"
echo "   4. Execute 'npm start' para iniciar o Metro bundler"
echo ""
echo "🚀 Boa sorte com o desenvolvimento!"
