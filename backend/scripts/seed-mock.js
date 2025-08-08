const fs = require('fs');
const path = require('path');

// Dados mock para simular usuários criados
const mockUsers = [
  {
    id: 'admin-001',
    name: 'Admin Lumii',
    email: 'admin@lumii.com',
    password: 'admin123',
    role: 'admin',
    isActive: true,
    createdAt: new Date(),
    stats: {
      totalEntries: 0,
      currentStreak: 0,
      longestStreak: 0,
      averageMood: 0,
      totalExercises: 0
    }
  },
  {
    id: 'mod-001',
    name: 'Moderador Teste',
    email: 'mod@lumii.com',
    password: 'mod123',
    role: 'moderator',
    isActive: true,
    createdAt: new Date(),
    stats: {
      totalEntries: 0,
      currentStreak: 0,
      longestStreak: 0,
      averageMood: 0,
      totalExercises: 0
    }
  },
  {
    id: 'user-001',
    name: 'Usuário Teste',
    email: 'user@lumii.com',
    password: 'user123',
    role: 'user',
    isActive: true,
    createdAt: new Date(),
    stats: {
      totalEntries: 0,
      currentStreak: 0,
      longestStreak: 0,
      averageMood: 0,
      totalExercises: 0
    }
  }
];

const seedMockUsers = async () => {
  try {
    console.log('🌱 Iniciando seed mock...');
    
    // Criar diretório de dados se não existir
    const dataDir = path.join(__dirname, '../../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    // Salvar usuários mock em arquivo JSON
    const usersFile = path.join(dataDir, 'mock-users.json');
    fs.writeFileSync(usersFile, JSON.stringify(mockUsers, null, 2));
    
    console.log('✅ Usuários mock criados:');
    mockUsers.forEach(user => {
      console.log(`   👤 ${user.name} (${user.email}) - ${user.role}`);
      console.log(`      Senha: ${user.password}`);
    });
    
    console.log('\n📁 Dados salvos em:', usersFile);
    console.log('💡 Use estes dados para testar o sistema de login');
    
  } catch (error) {
    console.error('❌ Erro durante o seed mock:', error);
  }
};

// Executar se chamado diretamente
if (require.main === module) {
  seedMockUsers();
}

module.exports = { seedMockUsers, mockUsers };
