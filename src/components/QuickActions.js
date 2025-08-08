import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const QuickActions = ({ onMoodSelect }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleAction = (action) => {
    switch (action.id) {
      case 'mood':
        // Abrir modal de humor ou navegar para página de humor
        if (onMoodSelect) {
          onMoodSelect();
        } else {
          navigate('/diario');
        }
        break;
      case 'exercise':
        navigate('/exercicios');
        break;
      case 'journal':
        navigate('/diario');
        break;
      case 'support':
        navigate('/apoio');
        break;
      case 'tips':
        navigate('/dicas');
        break;
      default:
        break;
    }
  };

  const getQuickActions = () => [
    {
      id: 'mood',
      title: 'Registrar Humor',
      icon: '😊',
      color: 'from-blue-500 to-blue-600',
      description: 'Como você está se sentindo hoje?',
      badge: user?.stats?.totalEntries > 0 ? `${user.stats.totalEntries} entradas` : null
    },
    {
      id: 'exercise',
      title: 'Exercícios',
      icon: '💪',
      color: 'from-green-500 to-green-600',
      description: 'Atividades para relaxar e energizar',
      badge: user?.stats?.totalExercises > 0 ? `${user.stats.totalExercises} completados` : null
    },
    {
      id: 'journal',
      title: 'Diário',
      icon: '📝',
      color: 'from-purple-500 to-purple-600',
      description: 'Reflita sobre seu dia',
      badge: user?.stats?.currentStreak > 0 ? `${user.stats.currentStreak} dias seguidos` : null
    },
    {
      id: 'support',
      title: 'Apoio',
      icon: '🤝',
      color: 'from-orange-500 to-orange-600',
      description: 'Conecte-se com outros',
      badge: null
    },
    {
      id: 'tips',
      title: 'Dicas',
      icon: '💡',
      color: 'from-yellow-500 to-yellow-600',
      description: 'Dicas para bem-estar mental',
      badge: null
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {getQuickActions().map((action) => (
        <button
          key={action.id}
          onClick={() => handleAction(action)}
          className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-gray-200 group relative"
        >
          <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform`}>
            {action.icon}
          </div>
          <h3 className="font-semibold text-gray-900 text-sm mb-1">
            {action.title}
          </h3>
          <p className="text-xs text-gray-600 mb-2">
            {action.description}
          </p>
          {action.badge && (
            <div className="absolute top-2 right-2">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                {action.badge}
              </span>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
