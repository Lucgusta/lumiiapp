const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./backend/config/database');

// Configuração de ambiente
require('./setup-env');
require('dotenv').config();

const authRoutes = require('./backend/routes/auth');
const userRoutes = require('./backend/routes/users');
const moodRoutes = require('./backend/routes/mood');
const exerciseRoutes = require('./backend/routes/exercises');
const analyticsRoutes = require('./backend/routes/analytics');
const goalRoutes = require('./backend/routes/goals');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware de segurança
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting (temporariamente desabilitado para debug)
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutos
//   max: 100 // limite de 100 requests por IP
// });
// app.use('/api/', limiter);

// Logging
app.use(morgan('combined'));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/goals', goalRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Conectar ao MongoDB e iniciar servidor
const startServer = async () => {
  try {
    await connectDB();
    console.log('✅ Banco de dados conectado com sucesso');
  } catch (error) {
    console.log('⚠️ Aviso: Banco de dados não disponível, mas servidor continuará funcionando');
  }
  
  // Iniciar servidor
  const server = app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📱 Frontend: http://localhost:3000`);
    console.log(`🔧 API: http://localhost:${PORT}/api`);
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('localhost')) {
      console.log('⚠️ Modo offline: Funcionalidades que requerem banco de dados não estarão disponíveis');
    }
  });
  
  // Tratamento de erros do servidor
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`❌ Porta ${PORT} já está em uso. Tente uma porta diferente.`);
      console.log('💡 Você pode alterar a porta no arquivo .env ou parar outros processos');
      process.exit(1);
    } else {
      console.error('❌ Erro no servidor:', error);
      process.exit(1);
    }
  });
};

startServer();

// Tratamento de erros global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado'
  });
});

module.exports = app;
