const connectDB = require('../config/database');
const User = require('../models/User');
require('dotenv').config();

const seedUsers = async () => {
  try {
    // Conectar ao MongoDB
    await connectDB();

    // Limpar usuários existentes
    await User.deleteMany({});
    console.log('🗑️ Usuários existentes removidos');

    // Criar usuários de teste
    const testUsers = [
      {
        name: 'Admin Lumii',
        email: 'admin@lumii.com',
        password: 'admin123',
        role: 'admin',
        avatar: 'https://via.placeholder.com/150/ef4444/ffffff?text=A',
        stats: {
          totalEntries: 25,
          currentStreak: 7,
          longestStreak: 15,
          averageMood: 4.2,
          totalExercises: 12,
          lastActive: new Date()
        },
        preferences: {
          theme: 'dark',
          notifications: {
            email: true,
            push: true,
            reminders: true
          },
          privacy: {
            profilePublic: false,
            shareProgress: false
          }
        }
      },
      {
        name: 'Usuário Teste',
        email: 'teste@lumii.com',
        password: 'teste123',
        role: 'user',
        avatar: 'https://via.placeholder.com/150/3b82f6/ffffff?text=T',
        stats: {
          totalEntries: 15,
          currentStreak: 3,
          longestStreak: 8,
          averageMood: 3.8,
          totalExercises: 8,
          lastActive: new Date()
        },
        preferences: {
          theme: 'auto',
          notifications: {
            email: true,
            push: false,
            reminders: true
          },
          privacy: {
            profilePublic: true,
            shareProgress: true
          }
        }
      },
      {
        name: 'Moderador Lumii',
        email: 'mod@lumii.com',
        password: 'mod123',
        role: 'moderator',
        avatar: 'https://via.placeholder.com/150/10b981/ffffff?text=M',
        stats: {
          totalEntries: 42,
          currentStreak: 12,
          longestStreak: 30,
          averageMood: 4.5,
          totalExercises: 20,
          lastActive: new Date()
        },
        preferences: {
          theme: 'light',
          notifications: {
            email: true,
            push: true,
            reminders: true
          },
          privacy: {
            profilePublic: true,
            shareProgress: true
          }
        }
      },
      {
        name: 'João Silva',
        email: 'joao@lumii.com',
        password: 'joao123',
        role: 'user',
        avatar: 'https://via.placeholder.com/150/8b5cf6/ffffff?text=J',
        stats: {
          totalEntries: 8,
          currentStreak: 1,
          longestStreak: 5,
          averageMood: 3.2,
          totalExercises: 4,
          lastActive: new Date()
        },
        preferences: {
          theme: 'auto',
          notifications: {
            email: false,
            push: true,
            reminders: false
          },
          privacy: {
            profilePublic: false,
            shareProgress: false
          }
        }
      },
      {
        name: 'Maria Santos',
        email: 'maria@lumii.com',
        password: 'maria123',
        role: 'user',
        avatar: 'https://via.placeholder.com/150/ec4899/ffffff?text=M',
        stats: {
          totalEntries: 35,
          currentStreak: 5,
          longestStreak: 12,
          averageMood: 4.1,
          totalExercises: 15,
          lastActive: new Date()
        },
        preferences: {
          theme: 'dark',
          notifications: {
            email: true,
            push: true,
            reminders: true
          },
          privacy: {
            profilePublic: true,
            shareProgress: true
          }
        }
      }
    ];

    // Criar usuários
    const createdUsers = await User.create(testUsers);
    console.log(`✅ ${createdUsers.length} usuários criados com sucesso!`);

    // Exibir informações dos usuários criados
    console.log('\n📋 Usuários de Teste Criados:');
    console.log('================================');
    
    createdUsers.forEach(user => {
      console.log(`\n👤 ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Senha: ${user.password}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Entradas: ${user.stats.totalEntries}`);
      console.log(`   Sequência: ${user.stats.currentStreak} dias`);
      console.log(`   Humor médio: ${user.stats.averageMood}`);
    });

    console.log('\n🎉 Seed concluído com sucesso!');
    console.log('\n💡 Dicas de uso:');
    console.log('   - Use admin@lumii.com / admin123 para acesso administrativo');
    console.log('   - Use teste@lumii.com / teste123 para testes gerais');
    console.log('   - Use mod@lumii.com / mod123 para acesso de moderador');

  } catch (error) {
    console.error('❌ Erro durante o seed:', error);
  } finally {
    const mongoose = require('mongoose');
    await mongoose.disconnect();
    console.log('🔌 Desconectado do MongoDB');
    process.exit(0);
  }
};

// Executar seed
seedUsers();
