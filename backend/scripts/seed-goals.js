const mongoose = require('mongoose');
const Goal = require('../models/Goal');
const User = require('../models/User');
require('dotenv').config();

// Conectar ao MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lumiiapp');
    console.log('✅ Conectado ao MongoDB');
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB:', error);
    process.exit(1);
  }
};

// Dados de exemplo para metas
const sampleGoals = [
  {
    title: 'Meditar por 7 dias seguidos',
    description: 'Pratique mindfulness diariamente para melhorar o bem-estar mental',
    type: 'wellness',
    category: 'weekly',
    targetValue: 7,
    currentValue: 3,
    unit: 'dias',
    priority: 'high',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
    tags: ['meditação', 'mindfulness', 'bem-estar'],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      time: '08:00'
    }
  },
  {
    title: 'Exercitar-se 4 vezes na semana',
    description: 'Mantenha uma rotina de exercícios para saúde física e mental',
    type: 'exercise',
    category: 'weekly',
    targetValue: 4,
    currentValue: 2,
    unit: 'vezes',
    priority: 'medium',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
    tags: ['exercício', 'saúde', 'fitness'],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      time: '18:00'
    }
  },
  {
    title: 'Manter humor acima de 7/10',
    description: 'Acompanhe e mantenha um humor positivo durante a semana',
    type: 'mood',
    category: 'weekly',
    targetValue: 7,
    currentValue: 6,
    unit: 'pontos',
    priority: 'high',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
    tags: ['humor', 'positividade', 'bem-estar'],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      time: '20:00'
    }
  },
  {
    title: 'Ler por 30 minutos diários',
    description: 'Desenvolva o hábito da leitura para crescimento pessoal',
    type: 'learning',
    category: 'daily',
    targetValue: 30,
    currentValue: 15,
    unit: 'minutos',
    priority: 'medium',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
    tags: ['leitura', 'aprendizado', 'crescimento'],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      time: '21:00'
    }
  },
  {
    title: 'Conectar com 3 amigos',
    description: 'Mantenha contato social regular com amigos e familiares',
    type: 'social',
    category: 'weekly',
    targetValue: 3,
    currentValue: 1,
    unit: 'pessoas',
    priority: 'medium',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
    tags: ['social', 'amizade', 'conexão'],
    reminderSettings: {
      enabled: true,
      frequency: 'weekly',
      time: '19:00'
    }
  }
];

// Função para criar metas para um usuário
const createGoalsForUser = async (userId) => {
  try {
    // Verificar se o usuário já tem metas
    const existingGoals = await Goal.find({ userId });
    if (existingGoals.length > 0) {
      console.log(`⚠️ Usuário ${userId} já possui metas. Pulando...`);
      return;
    }

    // Criar metas para o usuário
    const goalsToCreate = sampleGoals.map(goal => ({
      ...goal,
      userId
    }));

    const createdGoals = await Goal.insertMany(goalsToCreate);
    console.log(`✅ Criadas ${createdGoals.length} metas para usuário ${userId}`);
    
    return createdGoals;
  } catch (error) {
    console.error(`❌ Erro ao criar metas para usuário ${userId}:`, error);
  }
};

// Função principal
const seedGoals = async () => {
  try {
    await connectDB();

    // Buscar todos os usuários
    const users = await User.find({});
    
    if (users.length === 0) {
      console.log('⚠️ Nenhum usuário encontrado. Execute primeiro o seed de usuários.');
      process.exit(0);
    }

    console.log(`📋 Encontrados ${users.length} usuários`);

    // Criar metas para cada usuário
    for (const user of users) {
      console.log(`\n🎯 Criando metas para usuário: ${user.name} (${user.email})`);
      await createGoalsForUser(user._id);
    }

    console.log('\n🎉 Seed de metas concluído com sucesso!');
    
    // Mostrar estatísticas
    const totalGoals = await Goal.countDocuments();
    console.log(`📊 Total de metas no sistema: ${totalGoals}`);

  } catch (error) {
    console.error('❌ Erro durante o seed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado do MongoDB');
    process.exit(0);
  }
};

// Executar se chamado diretamente
if (require.main === module) {
  seedGoals();
}

module.exports = seedGoals;
