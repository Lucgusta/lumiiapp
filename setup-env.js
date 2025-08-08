const fs = require('fs');
const path = require('path');

// Configuração para desenvolvimento local
const envConfig = `# Server Configuration
PORT=5000
NODE_ENV=development

# Database - MongoDB Local
MONGODB_URI=mongodb://localhost:27017/lumii-app

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# CORS Configuration
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
`;

// Criar arquivo .env se não existir
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envConfig);
  console.log('✅ Arquivo .env criado com configurações locais');
} else {
  console.log('📝 Arquivo .env já existe');
}

console.log('🔧 Configuração concluída!');
console.log('💡 Para usar MongoDB local, certifique-se de que o MongoDB está instalado e rodando');
console.log('💡 Ou configure MONGODB_URI no arquivo .env para usar MongoDB Atlas');
