import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import goalService from '../services/goalService';
import { useAuth } from './AuthContext';

const GoalContext = createContext();

export const useGoals = () => {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoals deve ser usado dentro de um GoalProvider');
  }
  return context;
};

export const GoalProvider = ({ children }) => {
  const { user } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [upcomingGoals, setUpcomingGoals] = useState([]);

  // Carregar metas do usuário
  const loadGoals = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await goalService.getGoals();
      if (response.success) {
        setGoals(response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar metas:', error);
      setError('Erro ao carregar metas. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Carregar estatísticas
  const loadStats = useCallback(async () => {
    if (!user) return;
    
    try {
      const response = await goalService.getGoalStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  }, [user]);

  // Carregar metas próximas
  const loadUpcomingGoals = useCallback(async () => {
    if (!user) return;
    
    try {
      const response = await goalService.getUpcomingGoals(7);
      if (response.success) {
        setUpcomingGoals(response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar metas próximas:', error);
    }
  }, [user]);

  // Criar nova meta
  const createGoal = async (goalData) => {
    try {
      setError(null);
      
      // Validar dados
      const validation = goalService.validateGoalData(goalData);
      if (!validation.isValid) {
        setError(validation.errors.join(', '));
        return { success: false, errors: validation.errors };
      }

      const response = await goalService.createGoal(goalData);
      if (response.success) {
        setGoals(prev => [response.data, ...prev]);
        await loadStats(); // Recarregar estatísticas
        return { success: true, data: response.data };
      }
    } catch (error) {
      console.error('Erro ao criar meta:', error);
      setError('Erro ao criar meta. Tente novamente.');
      return { success: false, error: error.message };
    }
  };

  // Atualizar meta
  const updateGoal = async (id, goalData) => {
    try {
      setError(null);
      
      const response = await goalService.updateGoal(id, goalData);
      if (response.success) {
        setGoals(prev => prev.map(goal => 
          goal._id === id ? response.data : goal
        ));
        await loadStats(); // Recarregar estatísticas
        return { success: true, data: response.data };
      }
    } catch (error) {
      console.error('Erro ao atualizar meta:', error);
      setError('Erro ao atualizar meta. Tente novamente.');
      return { success: false, error: error.message };
    }
  };

  // Deletar meta
  const deleteGoal = async (id) => {
    try {
      setError(null);
      
      const response = await goalService.deleteGoal(id);
      if (response.success) {
        setGoals(prev => prev.filter(goal => goal._id !== id));
        await loadStats(); // Recarregar estatísticas
        return { success: true };
      }
    } catch (error) {
      console.error('Erro ao deletar meta:', error);
      setError('Erro ao deletar meta. Tente novamente.');
      return { success: false, error: error.message };
    }
  };

  // Atualizar progresso da meta
  const updateGoalProgress = async (id, currentValue) => {
    try {
      setError(null);
      
      const response = await goalService.updateGoalProgress(id, currentValue);
      if (response.success) {
        setGoals(prev => prev.map(goal => 
          goal._id === id ? response.data : goal
        ));
        await loadStats(); // Recarregar estatísticas
        return { success: true, data: response.data };
      }
    } catch (error) {
      console.error('Erro ao atualizar progresso:', error);
      setError('Erro ao atualizar progresso. Tente novamente.');
      return { success: false, error: error.message };
    }
  };

  // Atualizar status da meta
  const updateGoalStatus = async (id, status) => {
    try {
      setError(null);
      
      const response = await goalService.updateGoalStatus(id, status);
      if (response.success) {
        setGoals(prev => prev.map(goal => 
          goal._id === id ? response.data : goal
        ));
        await loadStats(); // Recarregar estatísticas
        return { success: true, data: response.data };
      }
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      setError('Erro ao atualizar status. Tente novamente.');
      return { success: false, error: error.message };
    }
  };

  // Obter meta por ID
  const getGoalById = useCallback((id) => {
    return goals.find(goal => goal._id === id);
  }, [goals]);

  // Filtrar metas por tipo
  const getGoalsByType = useCallback((type) => {
    return goals.filter(goal => goal.type === type);
  }, [goals]);

  // Filtrar metas por status
  const getGoalsByStatus = useCallback((status) => {
    return goals.filter(goal => goal.status === status);
  }, [goals]);

  // Obter metas atrasadas
  const getOverdueGoals = useCallback(() => {
    const now = new Date();
    return goals.filter(goal => 
      goal.status !== 'completed' && 
      new Date(goal.targetDate) < now
    );
  }, [goals]);

  // Obter metas para hoje
  const getTodayGoals = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return goals.filter(goal => {
      const targetDate = new Date(goal.targetDate);
      targetDate.setHours(0, 0, 0, 0);
      return targetDate.getTime() === today.getTime();
    });
  }, [goals]);

  // Calcular progresso geral
  const getOverallProgress = useCallback(() => {
    if (goals.length === 0) return 0;
    
    const totalProgress = goals.reduce((sum, goal) => sum + goal.progress, 0);
    return Math.round(totalProgress / goals.length);
  }, [goals]);

  // Carregar dados iniciais
  useEffect(() => {
    if (user) {
      loadGoals();
      loadStats();
      loadUpcomingGoals();
    }
  }, [user, loadGoals, loadStats, loadUpcomingGoals]);

  // Limpar dados quando usuário fizer logout
  useEffect(() => {
    if (!user) {
      setGoals([]);
      setStats(null);
      setUpcomingGoals([]);
      setError(null);
    }
  }, [user]);

  const value = {
    // Estado
    goals,
    loading,
    error,
    stats,
    upcomingGoals,
    
    // Ações
    createGoal,
    updateGoal,
    deleteGoal,
    updateGoalProgress,
    updateGoalStatus,
    loadGoals,
    loadStats,
    loadUpcomingGoals,
    
    // Utilitários
    getGoalById,
    getGoalsByType,
    getGoalsByStatus,
    getOverdueGoals,
    getTodayGoals,
    getOverallProgress,
    
    // Limpar erro
    clearError: () => setError(null)
  };

  return (
    <GoalContext.Provider value={value}>
      {children}
    </GoalContext.Provider>
  );
};
