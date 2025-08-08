const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Try MongoDB Atlas first, fallback to local MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lumii-app';
    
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
        await mongoose.connect('mongodb://localhost:27017/lumii-app');
        console.log('✅ Conectado ao MongoDB local');
      } catch (localError) {
        console.error('❌ Erro ao conectar ao MongoDB local:', localError.message);
        console.log('💡 Para usar MongoDB local, instale e inicie o MongoDB');
        console.log('💡 Ou configure MONGODB_URI no arquivo .env');
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
