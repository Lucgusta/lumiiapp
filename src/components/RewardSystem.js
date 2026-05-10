import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const RewardSystem = () => {
  const { user } = useAuth();
  const { getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();
  
  const [userStats, setUserStats] = useState({
    level: 5,
    experience: 1250,
    totalPoints: 3200,
    streak: 7,
    badges: 8,
    achievements: 12
  });

  const [recentRewards, setRecentRewards] = useState([
    {
      id: 1,
      type: 'streak',
      title: 'Sequência de 7 dias! 🔥',
      points: 100,
      icon: '🔥',
      timestamp: '2h atrás'
    },
    {
      id: 2,
      type: 'exercise',
      title: 'Primeira meditação do dia 🧘',
      points: 50,
      icon: '🧘',
      timestamp: '1h atrás'
    },
    {
      id: 3,
      type: 'mood',
      title: 'Humor positivo registrado 😊',
      points: 25,
      icon: '😊',
      timestamp: '30min atrás'
    }
  ]);

  const [availableRewards, setAvailableRewards] = useState([
    {
      id: 1,
      title: 'Café Premium ☕',
      description: 'Desconto de 20% em cafés',
      pointsRequired: 500,
      icon: '☕',
      category: 'lifestyle'
    },
    {
      id: 2,
      title: 'Meditação Guiada 🧘',
      description: 'Sessão personalizada de 30min',
      pointsRequired: 300,
      icon: '🧘',
      category: 'wellness'
    },
    {
      id: 3,
      title: 'Relatório Detalhado 📊',
      description: 'Análise completa do seu progresso',
      pointsRequired: 200,
      icon: '📊',
      category: 'insights'
    }
  ]);

  const [showRewardModal, setShowRewardModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);

  useEffect(() => {
    // Simular atualização de estatísticas
    updateUserStats();
  }, []);

  const updateUserStats = () => {
    // Simular ganho de experiência baseado em atividades
    const newExp = userStats.experience + Math.floor(Math.random() * 50);
    const newLevel = Math.floor(newExp / 250) + 1;
    
    setUserStats(prev => ({
      ...prev,
      experience: newExp,
      level: newLevel
    }));
  };

  const getLevelProgress = () => {
    const expInLevel = userStats.experience % 250;
    return (expInLevel / 250) * 100;
  };

  const getNextLevelExp = () => {
    return 250 - (userStats.experience % 250);
  };

  const getLevelTitle = (level) => {
    if (level < 5) return 'Iniciante';
    if (level < 10) return 'Aprendiz';
    if (level < 15) return 'Intermediário';
    if (level < 20) return 'Avançado';
    if (level < 25) return 'Especialista';
    return 'Mestre';
  };

  const claimReward = (reward) => {
    if (userStats.totalPoints >= reward.pointsRequired) {
      setSelectedReward(reward);
      setShowRewardModal(true);
      
      // Simular reivindicação
      setTimeout(() => {
        setUserStats(prev => ({
          ...prev,
          totalPoints: prev.totalPoints - reward.pointsRequired
        }));
        setShowRewardModal(false);
        setSelectedReward(null);
      }, 2000);
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'lifestyle': return 'from-pink-400 to-rose-500';
      case 'wellness': return 'from-green-400 to-emerald-500';
      case 'insights': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <div className="flex-1">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            🏆 Sistema de Recompensas
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Ganhe pontos, suba de nível e desbloqueie recompensas
          </p>
        </div>
      </div>

      {/* User Stats Overview */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 sm:p-6 border border-purple-200">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
          {/* Level */}
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-2">
              Nível {userStats.level}
            </div>
            <div className="text-xs sm:text-sm text-purple-700 font-medium">
              {getLevelTitle(userStats.level)}
            </div>
            <div className="mt-2 sm:mt-3">
              <div className="w-full bg-purple-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getLevelProgress()}%` }}
                ></div>
              </div>
              <div className="text-xs text-purple-600 mt-1">
                {getNextLevelExp()} XP para o próximo nível
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-2">
              {userStats.experience}
            </div>
            <div className="text-xs sm:text-sm text-blue-700 font-medium">
              Experiência Total
            </div>
          </div>

          {/* Points */}
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">
              {userStats.totalPoints}
            </div>
            <div className="text-xs sm:text-sm text-green-700 font-medium">
              Pontos Disponíveis
            </div>
          </div>

          {/* Streak */}
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-orange-600 mb-2">
              {userStats.streak}
            </div>
            <div className="text-xs sm:text-sm text-orange-700 font-medium">
              Dias Consecutivos
            </div>
          </div>
        </div>
      </div>

      {/* Recent Rewards */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          🎁 Recompensas Recentes
        </h3>
        <div className="space-y-3">
          {recentRewards.map((reward) => (
            <div
              key={reward.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{reward.icon}</div>
                <div>
                  <h4 className="font-medium text-gray-900">{reward.title}</h4>
                  <p className="text-sm text-gray-500">{reward.timestamp}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">+{reward.points} pontos</span>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Rewards */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          🎯 Recompensas Disponíveis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableRewards.map((reward) => (
            <div
              key={reward.id}
              className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                userStats.totalPoints >= reward.pointsRequired
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${getCategoryColor(reward.category)} flex items-center justify-center text-white text-2xl`}>
                  {reward.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{reward.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <span className="text-sm text-gray-600">Custo:</span>
                  <span className="font-semibold text-blue-600">{reward.pointsRequired} pontos</span>
                </div>
                <button
                  onClick={() => claimReward(reward)}
                  disabled={userStats.totalPoints < reward.pointsRequired}
                  className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                    userStats.totalPoints >= reward.pointsRequired
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {userStats.totalPoints >= reward.pointsRequired ? 'Reivindicar' : 'Pontos Insuficientes'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reward Modal */}
      {showRewardModal && selectedReward && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Recompensa Reivindicada!
            </h3>
            <p className="text-gray-600 mb-4">
              Você desbloqueou: <strong>{selectedReward.title}</strong>
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-green-700">
                ✅ {selectedReward.description}
              </p>
            </div>
            <button
              onClick={() => setShowRewardModal(false)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {availableRewards.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎁</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Nenhuma recompensa disponível
          </h3>
          <p className="text-gray-600 mb-6">
            Continue usando o app para desbloquear novas recompensas
          </p>
        </div>
      )}
    </div>
  );
};

export default RewardSystem;
