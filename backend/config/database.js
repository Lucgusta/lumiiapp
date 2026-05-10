const mongoose = require('mongoose');

const connectDB = async () => {
  // Try MongoDB Atlas first, fallback to local MongoDB
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lumiiapp';
  
  try {
    await mongoose.connect(mongoURI, {
      // Remove deprecated options
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    
    console.log('✅ Conectado ao MongoDB');
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB:', error.message);
    
    // If Atlas fails, try local MongoDB
    if (mongoURI && mongoURI.includes('mongodb+srv')) {
      console.log('🔄 Tentando conectar ao MongoDB local...');
      try {
        await mongoose.connect('mongodb://localhost:27017/lumiiapp');
        console.log('✅ Conectado ao MongoDB local');
      } catch (localError) {
        console.error('❌ Erro ao conectar ao MongoDB local:', localError.message);
        console.log('💡 Para usar MongoDB local, instale e inicie o MongoDB');
        console.log('💡 Ou configure MONGODB_URI no arquivo .env');
        console.log('🔄 Continuando sem banco de dados para desenvolvimento...');
        throw new Error('MongoDB não disponível');
      }
    } else {
      console.log('🔄 Continuando sem banco de dados para desenvolvimento...');
      throw new Error('MongoDB não disponível');
    }
  }
};

module.exports = connectDB;
