import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const WeeklyInsights = () => {
  const { user } = useAuth();
  const { getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();
  
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento de insights
    setTimeout(() => {
      generateInsights();
      setLoading(false);
    }, 1000);
  }, []);

  const generateInsights = () => {
    const mockInsights = [
      {
        id: 1,
        type: 'trend',
        title: 'Humor em Ascensão 📈',
        description: 'Seu humor tem melhorado consistentemente esta semana. Continue com as práticas positivas!',
        icon: '📈',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        confidence: 85,
        category: 'positive'
      },
      {
        id: 2,
        type: 'pattern',
        title: 'Padrão de Exercícios 🧘',
        description: 'Você tende a se exercitar mais nos dias de sol. Considere exercícios indoor para dias chuvosos.',
        icon: '🧘',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        confidence: 72,
        category: 'insight'
      },
      {
        id: 3,
        type: 'recommendation',
        title: 'Momento Ideal para Meditação ⏰',
        description: 'Baseado em seus dados, 8h da manhã é quando você está mais focado para meditação.',
        icon: '⏰',
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200',
        confidence: 91,
        category: 'recommendation'
      },
      {
        id: 4,
        type: 'achievement',
        title: 'Nova Conquista Desbloqueada! 🏆',
        description: 'Você completou 7 dias seguidos de registro de humor. Parabéns pela consistência!',
        icon: '🏆',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        confidence: 100,
        category: 'achievement'
      },
      {
        id: 5,
        type: 'alert',
        title: 'Padrão de Sono Irregular 😴',
        description: 'Seus horários de sono têm variado muito. Tente manter uma rotina mais consistente.',
        icon: '😴',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        confidence: 68,
        category: 'alert'
      }
    ];

    setInsights(mockInsights);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'positive': return '✅';
      case 'insight': return '💡';
      case 'recommendation': return '🎯';
      case 'achievement': return '🎉';
      case 'alert': return '⚠️';
      default: return 'ℹ️';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'positive': return 'text-green-700 bg-green-100';
      case 'insight': return 'text-blue-700 bg-blue-100';
      case 'recommendation': return 'text-purple-700 bg-purple-100';
      case 'achievement': return 'text-yellow-700 bg-yellow-100';
      case 'alert': return 'text-orange-700 bg-orange-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'positive': return 'Positivo';
      case 'insight': return 'Insight';
      case 'recommendation': return 'Recomendação';
      case 'achievement': return 'Conquista';
      case 'alert': return 'Atenção';
      default: return 'Informação';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              💡 Insights Semanais
            </h2>
            <p className="text-gray-600">
              Análises personalizadas baseadas em seus dados
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <div className="flex-1">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            💡 Insights Semanais
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Análises personalizadas baseadas em seus dados
          </p>
        </div>
        <div className="flex items-center justify-between sm:justify-end space-x-2">
          <span className="text-xs sm:text-sm text-gray-500">Atualizado há 2h</span>
          <button
            onClick={() => {
              setLoading(true);
              setTimeout(() => {
                generateInsights();
                setLoading(false);
              }, 1000);
            }}
            className="text-blue-500 hover:text-blue-600 text-sm font-medium px-3 py-1 rounded-lg hover:bg-blue-50"
          >
            Atualizar
          </button>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {insights.map((insight) => (
                      <div
              key={insight.id}
              className={`bg-white rounded-xl shadow-sm border ${insight.borderColor} p-4 sm:p-6 hover:shadow-md transition-shadow`}
            >
              {/* Insight Header */}
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 ${insight.bgColor} rounded-full flex items-center justify-center text-lg sm:text-2xl`}>
                  {insight.icon}
                </div>
                <div className="flex flex-col items-end space-y-1 sm:space-y-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(insight.category)}`}>
                    {getCategoryIcon(insight.category)} {getCategoryLabel(insight.category)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {insight.confidence}% confiança
                  </span>
                </div>
              </div>

              {/* Insight Content */}
              <h3 className={`text-base sm:text-lg font-semibold ${insight.color} mb-2`}>
                {insight.title}
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                {insight.description}
              </p>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              {insight.type === 'recommendation' && (
                <button className="flex-1 bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Aplicar
                </button>
              )}
              {insight.type === 'alert' && (
                <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Resolver
                </button>
              )}
              {insight.type === 'achievement' && (
                <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Compartilhar
                </button>
              )}
              <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Mais Info
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          📊 Resumo da Semana
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">7</div>
            <div className="text-sm text-gray-600">Dias Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="text-sm text-gray-600">Humor Positivo</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">12</div>
            <div className="text-sm text-gray-600">Exercícios</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">3</div>
            <div className="text-sm text-gray-600">Conquistas</div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {insights.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💡</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Nenhum insight disponível ainda
          </h3>
          <p className="text-gray-600 mb-6">
            Continue usando o app para gerar insights personalizados
          </p>
          <button
            onClick={() => {
              setLoading(true);
              setTimeout(() => {
                generateInsights();
                setLoading(false);
              }, 1000);
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Gerar Insights
          </button>
        </div>
      )}
    </div>
  );
};

export default WeeklyInsights;
