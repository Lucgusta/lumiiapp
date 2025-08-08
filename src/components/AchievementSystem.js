import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AchievementSystem = () => {
  const { user, updateUser } = useAuth();
  const [achievements, setAchievements] = useState([]);
  const [showAchievement, setShowAchievement] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState(null);
  const [level, setLevel] = useState(1);
  const [experience, setExperience] = useState(0);
  const [streak, setStreak] = useState(0);

  // Definir todas as conquistas disponíveis
  const allAchievements = [
    {
      id: 'first_entry',
      title: 'Primeiro Passo',
      description: 'Registre seu primeiro humor',
      icon: '🌟',
      points: 10,
      category: 'mood',
      condition: (stats) => stats.totalEntries >= 1,
      unlocked: false
    },
    {
      id: 'week_streak',
      title: 'Consistente',
      description: 'Registre seu humor por 7 dias seguidos',
      icon: '📅',
      points: 50,
      category: 'streak',
      condition: (stats) => stats.currentStreak >= 7,
      unlocked: false
    },
    {
      id: 'month_streak',
      title: 'Dedicado',
      description: 'Registre seu humor por 30 dias seguidos',
      icon: '📆',
      points: 200,
      category: 'streak',
      condition: (stats) => stats.currentStreak >= 30,
      unlocked: false
    },
    {
      id: 'positive_week',
      title: 'Semana Positiva',
      description: 'Tenha uma semana com humor médio acima de 4',
      icon: '😊',
      points: 75,
      category: 'mood',
      condition: (stats) => stats.averageMood >= 4 && stats.totalEntries >= 7,
      unlocked: false
    },
    {
      id: 'first_exercise',
      title: 'Ativo',
      description: 'Complete seu primeiro exercício',
      icon: '💪',
      points: 25,
      category: 'exercise',
      condition: (stats) => stats.totalExercises >= 1,
      unlocked: false
    },
    {
      id: 'exercise_week',
      title: 'Fitness',
      description: 'Complete exercícios por 7 dias seguidos',
      icon: '🏃‍♂️',
      points: 100,
      category: 'exercise',
      condition: (stats) => stats.totalExercises >= 7,
      unlocked: false
    },
    {
      id: 'meditation_master',
      title: 'Mestre da Meditação',
      description: 'Complete 10 sessões de meditação',
      icon: '🧘',
      points: 150,
      category: 'meditation',
      condition: (stats) => (stats.meditationSessions || 0) >= 10,
      unlocked: false
    },
    {
      id: 'community_helper',
      title: 'Ajudante da Comunidade',
      description: 'Ajude 5 outros usuários',
      icon: '🤝',
      points: 80,
      category: 'social',
      condition: (stats) => (stats.helpCount || 0) >= 5,
      unlocked: false
    },
    {
      id: 'mood_explorer',
      title: 'Explorador de Humor',
      description: 'Registre todos os tipos de humor (1-5)',
      icon: '🎭',
      points: 60,
      category: 'mood',
      condition: (stats) => (stats.moodVariety || 0) >= 5,
      unlocked: false
    },
    {
      id: 'early_bird',
      title: 'Madrugador',
      description: 'Registre seu humor antes das 8h por 5 dias',
      icon: '🌅',
      points: 40,
      category: 'time',
      condition: (stats) => (stats.earlyEntries || 0) >= 5,
      unlocked: false
    },
    {
      id: 'night_owl',
      title: 'Coruja Noturna',
      description: 'Registre seu humor após 22h por 5 dias',
      icon: '🦉',
      points: 40,
      category: 'time',
      condition: (stats) => (stats.lateEntries || 0) >= 5,
      unlocked: false
    },
    {
      id: 'reflection_master',
      title: 'Mestre da Reflexão',
      description: 'Escreva notas em 10 entradas diferentes',
      icon: '📝',
      points: 90,
      category: 'journal',
      condition: (stats) => (stats.notesCount || 0) >= 10,
      unlocked: false
    },
    {
      id: 'perfect_week',
      title: 'Semana Perfeita',
      description: 'Registre humor todos os dias da semana com média 4.5+',
      icon: '⭐',
      points: 300,
      category: 'mood',
      condition: (stats) => stats.currentStreak >= 7 && stats.averageMood >= 4.5,
      unlocked: false
    },
    {
      id: 'century_club',
      title: 'Clube do Século',
      description: 'Registre 100 entradas de humor',
      icon: '💯',
      points: 500,
      category: 'mood',
      condition: (stats) => stats.totalEntries >= 100,
      unlocked: false
    },
    {
      id: 'wellness_guru',
      title: 'Guru do Bem-estar',
      description: 'Desbloqueie todas as conquistas básicas',
      icon: '👑',
      points: 1000,
      category: 'special',
      condition: (stats) => achievements.filter(a => a.category !== 'special').length >= 10,
      unlocked: false
    }
  ];

  useEffect(() => {
    // Carregar conquistas salvas
    const savedAchievements = localStorage.getItem('lumii_achievements');
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    }

    // Carregar nível e experiência
    const savedLevel = localStorage.getItem('lumii_level');
    const savedExperience = localStorage.getItem('lumii_experience');
    
    if (savedLevel) setLevel(parseInt(savedLevel));
    if (savedExperience) setExperience(parseInt(savedExperience));

    // Verificar conquistas
    checkAchievements();
  }, [user]);

  const checkAchievements = () => {
    if (!user?.stats) return;

    const newAchievements = [];
    const currentStats = user.stats;

    allAchievements.forEach(achievement => {
      const isUnlocked = achievement.condition(currentStats);
      const alreadyUnlocked = achievements.find(a => a.id === achievement.id)?.unlocked;

      if (isUnlocked && !alreadyUnlocked) {
        const newAchievement = {
          ...achievement,
          unlocked: true,
          unlockedAt: new Date().toISOString()
        };
        newAchievements.push(newAchievement);
        unlockAchievement(newAchievement);
      }
    });

    if (newAchievements.length > 0) {
      setAchievements(prev => [...prev, ...newAchievements]);
      localStorage.setItem('lumii_achievements', JSON.stringify([...achievements, ...newAchievements]));
    }
  };

  const unlockAchievement = (achievement) => {
    // Mostrar notificação de conquista
    setCurrentAchievement(achievement);
    setShowAchievement(true);

    // Adicionar pontos de experiência
    addExperience(achievement.points);

    // Auto-hide após 5 segundos
    setTimeout(() => {
      setShowAchievement(false);
    }, 5000);
  };

  const addExperience = (points) => {
    const newExperience = experience + points;
    const experienceToNextLevel = level * 100; // 100 XP por nível

    if (newExperience >= experienceToNextLevel) {
      // Subir de nível
      const newLevel = level + 1;
      setLevel(newLevel);
      setExperience(newExperience - experienceToNextLevel);
      localStorage.setItem('lumii_level', newLevel.toString());
      
      // Mostrar notificação de nível
      setCurrentAchievement({
        title: `Nível ${newLevel}! 🎉`,
        description: `Parabéns! Você subiu para o nível ${newLevel}`,
        icon: '🎊',
        points: 0
      });
      setShowAchievement(true);
    } else {
      setExperience(newExperience);
    }

    localStorage.setItem('lumii_experience', newExperience.toString());
  };

  const getLevelProgress = () => {
    const experienceToNextLevel = level * 100;
    return (experience / experienceToNextLevel) * 100;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      mood: '😊',
      streak: '📅',
      exercise: '💪',
      meditation: '🧘',
      social: '🤝',
      time: '⏰',
      journal: '📝',
      special: '👑'
    };
    return icons[category] || '🏆';
  };

  const getCategoryColor = (category) => {
    const colors = {
      mood: 'bg-blue-100 text-blue-800',
      streak: 'bg-green-100 text-green-800',
      exercise: 'bg-orange-100 text-orange-800',
      meditation: 'bg-purple-100 text-purple-800',
      social: 'bg-pink-100 text-pink-800',
      time: 'bg-yellow-100 text-yellow-800',
      journal: 'bg-indigo-100 text-indigo-800',
      special: 'bg-red-100 text-red-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getTotalPoints = () => {
    return achievements.reduce((total, achievement) => total + achievement.points, 0);
  };

  const getUnlockedCount = () => {
    return achievements.filter(a => a.unlocked).length;
  };

  return (
    <div className="space-y-6">
      {/* Achievement Notification */}
      {showAchievement && currentAchievement && (
        <div className="fixed top-4 right-4 z-50 max-w-sm">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-lg p-4 animate-bounce">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{currentAchievement.icon}</div>
              <div className="flex-1">
                <h4 className="font-bold text-white">{currentAchievement.title}</h4>
                <p className="text-yellow-100 text-sm">{currentAchievement.description}</p>
                {currentAchievement.points > 0 && (
                  <p className="text-yellow-100 text-xs">+{currentAchievement.points} XP</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Level and Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Seu Progresso</h3>
            <p className="text-sm text-gray-600">Nível {level} • {getUnlockedCount()}/{allAchievements.length} conquistas</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{getTotalPoints()}</div>
            <div className="text-sm text-gray-600">Pontos Totais</div>
          </div>
        </div>

        {/* Level Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Nível {level}</span>
            <span>Nível {level + 1}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${getLevelProgress()}%` }}
            ></div>
          </div>
          <div className="text-center text-sm text-gray-600 mt-2">
            {experience} / {level * 100} XP
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{level}</div>
            <div className="text-xs text-gray-600">Nível</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{getUnlockedCount()}</div>
            <div className="text-xs text-gray-600">Conquistas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{getTotalPoints()}</div>
            <div className="text-xs text-gray-600">Pontos</div>
          </div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Conquistas</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allAchievements.map(achievement => {
            const isUnlocked = achievements.find(a => a.id === achievement.id)?.unlocked || false;
            
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border transition-all duration-300 ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`text-2xl ${isUnlocked ? '' : 'grayscale'}`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`font-semibold ${isUnlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                        {achievement.title}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(achievement.category)}`}>
                        {getCategoryIcon(achievement.category)}
                      </span>
                    </div>
                    <p className={`text-sm ${isUnlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                      {achievement.description}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {achievement.points} XP
                      </span>
                      {isUnlocked && (
                        <span className="text-xs text-green-600 font-medium">
                          ✓ Desbloqueada
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Categories */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Categorias</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries({
            mood: 'Humor',
            streak: 'Sequências',
            exercise: 'Exercícios',
            meditation: 'Meditação',
            social: 'Social',
            time: 'Tempo',
            journal: 'Diário',
            special: 'Especiais'
          }).map(([category, label]) => {
            const categoryAchievements = allAchievements.filter(a => a.category === category);
            const unlockedCount = categoryAchievements.filter(a => 
              achievements.find(ua => ua.id === a.id)?.unlocked
            ).length;
            
            return (
              <div key={category} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-2">{getCategoryIcon(category)}</div>
                <div className="font-medium text-gray-900">{label}</div>
                <div className="text-sm text-gray-600">
                  {unlockedCount}/{categoryAchievements.length}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => addExperience(50)}
            className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-sm font-medium text-blue-900">Ganhar 50 XP</div>
          </button>
          <button
            onClick={() => {
              const testAchievement = allAchievements[0];
              unlockAchievement(testAchievement);
            }}
            className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors"
          >
            <div className="text-2xl mb-2">🏆</div>
            <div className="text-sm font-medium text-yellow-900">Testar Conquista</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AchievementSystem;
