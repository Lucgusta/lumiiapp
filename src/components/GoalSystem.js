import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useGoals } from '../contexts/GoalContext';

const GoalSystem = () => {
  const { user } = useAuth();
  const { getThemeClasses } = useTheme();
  const { 
    goals, 
    loading, 
    error, 
    stats, 
    createGoal, 
    updateGoal, 
    deleteGoal, 
    updateGoalProgress,
    clearError 
  } = useGoals();
  const themeClasses = getThemeClasses();

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    type: 'wellness',
    targetValue: 1,
    unit: 'vezes',
    priority: 'medium',
    category: 'weekly'
  });

  // Funções auxiliares
  const getGoalIcon = (type) => {
    const icons = {
      mood: '😊',
      exercise: '💪',
      wellness: '🧘',
      social: '👥',
      learning: '📚',
      personal: '🎯'
    };
    return icons[type] || '🎯';
  };

  const getGoalColorClass = (type) => {
    const colorClasses = {
      mood: 'from-blue-400 to-blue-600',
      exercise: 'from-green-400 to-green-600',
      wellness: 'from-purple-400 to-purple-600',
      social: 'from-pink-400 to-pink-600',
      learning: 'from-yellow-400 to-yellow-600',
      personal: 'from-indigo-400 to-indigo-600'
    };
    return colorClasses[type] || 'from-gray-400 to-gray-600';
  };

  const getStatusColor = (status) => {
    const colors = {
      not_started: 'bg-gray-100 text-gray-800',
      in_progress: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      paused: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    const texts = {
      not_started: 'Não Iniciado',
      in_progress: 'Em Andamento',
      completed: 'Concluído',
      paused: 'Pausado',
      overdue: 'Atrasado'
    };
    return texts[status] || 'Desconhecido';
  };

  const addNewGoal = async () => {
    if (newGoal.title.trim() && newGoal.description.trim()) {
      try {
        // Calcular data alvo (7 dias a partir de hoje)
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 7);
        
        const goalData = {
          ...newGoal,
          targetDate: targetDate.toISOString(),
          tags: []
        };
        
        const result = await createGoal(goalData);
        if (result.success) {
          setShowAddGoal(false);
          setNewGoal({
            title: '',
            description: '',
            type: 'wellness',
            targetValue: 1,
            unit: 'vezes',
            priority: 'medium',
            category: 'weekly'
          });
        }
      } catch (error) {
        console.error('Erro ao criar meta:', error);
      }
    }
  };

  // Tratamento de erro
  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Erro ao carregar metas
          </h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={clearError}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  // Indicador de carregamento
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando metas...</p>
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
            🎯 Suas Metas
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Defina objetivos e acompanhe seu progresso
          </p>
        </div>
        <button
          onClick={() => setShowAddGoal(true)}
          className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 sm:py-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
        >
          + Nova Meta
        </button>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {goals.map((goal) => {
          const status = goal.status;
          const icon = getGoalIcon(goal.type);
          return (
            <div
              key={goal._id}
              className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-md transition-shadow ${
                status === 'completed' ? 'ring-2 ring-green-200' : ''
              }`}
            >
              {/* Goal Header */}
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r ${getGoalColorClass(goal.type)} flex items-center justify-center text-white text-lg sm:text-xl`}>
                  {icon}
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                  {getStatusText(status)}
                </span>
              </div>

              {/* Goal Content */}
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                {goal.title}
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                {goal.description}
              </p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progresso</span>
                  <span>{Math.round(goal.progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      status === 'completed' 
                        ? 'bg-gradient-to-r from-green-400 to-green-600' 
                        : 'bg-gradient-to-r from-blue-400 to-blue-600'
                    }`}
                    style={{ width: `${goal.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Progress Numbers */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">
                  {goal.currentValue} / {goal.targetValue} {goal.unit}
                </span>
                <span className="text-gray-500">
                  {goal.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Goal Modal */}
      {showAddGoal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Criar Nova Meta
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título da Meta
                </label>
                <input
                  type="text"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="Ex: Meditar por 30 dias"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={newGoal.description}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  rows="3"
                  placeholder="Descreva sua meta..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo
                </label>
                <select
                  value={newGoal.type}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                >
                  <option value="wellness">Bem-estar</option>
                  <option value="mood">Humor</option>
                  <option value="exercise">Exercício</option>
                  <option value="social">Social</option>
                  <option value="learning">Aprendizado</option>
                  <option value="personal">Pessoal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor Alvo
                </label>
                <input
                  type="number"
                  value={newGoal.targetValue}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, targetValue: parseInt(e.target.value) || 1 }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unidade
                </label>
                <input
                  type="text"
                  value={newGoal.unit}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, unit: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="Ex: vezes, dias, minutos"
                />
              </div>

              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <button
                  onClick={() => setShowAddGoal(false)}
                  className="w-full sm:flex-1 px-4 py-3 sm:py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
                >
                  Cancelar
                </button>
                <button
                  onClick={addNewGoal}
                  className="w-full sm:flex-1 px-4 py-3 sm:py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm sm:text-base"
                >
                  Criar Meta
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {goals.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎯</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Nenhuma meta definida ainda
          </h3>
          <p className="text-gray-600 mb-6">
            Crie sua primeira meta para começar a acompanhar seu progresso
          </p>
          <button
            onClick={() => setShowAddGoal(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Criar Primeira Meta
          </button>
        </div>
      )}
    </div>
  );
};

export default GoalSystem;
