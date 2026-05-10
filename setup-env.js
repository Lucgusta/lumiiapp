// Configuração de ambiente para desenvolvimento
const fs = require('fs');
const path = require('path');

// Variáveis de ambiente padrão
const envVars = {
  PORT: '5000',
  NODE_ENV: 'development',
  MONGODB_URI: 'mongodb://localhost:27017/lumiiapp',
  JWT_SECRET: 'lumii-super-secret-key-2024-change-in-production',
  FRONTEND_URL: 'http://localhost:3000',
  RATE_LIMIT_WINDOW_MS: '900000',
  RATE_LIMIT_MAX_REQUESTS: '100',
  LOG_LEVEL: 'debug'
};

// Aplicar variáveis de ambiente
Object.keys(envVars).forEach(key => {
  if (!process.env[key]) {
    process.env[key] = envVars[key];
    console.log(`🔧 Configurando ${key}=${envVars[key]}`);
  }
});

console.log('✅ Configuração de ambiente aplicada');
console.log(`🚀 Servidor configurado para porta ${process.env.PORT}`);
console.log(`📱 Frontend configurado para ${process.env.FRONTEND_URL}`);

module.exports = envVars;
