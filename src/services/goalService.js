import axios from 'axios';
import storageService from './storageService';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const goalApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

goalApi.interceptors.request.use(
  async (config) => {
    const token = await storageService.getItem('lumii_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

goalApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await storageService.removeItem('lumii_token');
      await storageService.removeItem('lumii_user');
    }
    return Promise.reject(error);
  }
);

class GoalService {
  async getGoals() {
    const response = await goalApi.get('/goals');
    return response.data;
  }

  async getGoalById(goalId) {
    const response = await goalApi.get(`/goals/${goalId}`);
    return response.data;
  }

  async createGoal(goalData) {
    const response = await goalApi.post('/goals', goalData);
    return response.data;
  }

  async updateGoal(goalId, updates) {
    const response = await goalApi.put(`/goals/${goalId}`, updates);
    return response.data;
  }

  async deleteGoal(goalId) {
    const response = await goalApi.delete(`/goals/${goalId}`);
    return response.data;
  }

  async updateGoalProgress(goalId, currentValue) {
    const response = await goalApi.patch(`/goals/${goalId}/progress`, { currentValue });
    return response.data;
  }

  async updateGoalStatus(goalId, status) {
    const response = await goalApi.patch(`/goals/${goalId}/status`, { status });
    return response.data;
  }

  async getGoalStats() {
    const response = await goalApi.get('/goals/stats/overview');
    return response.data;
  }

  async getUpcomingGoals(days = 7) {
    const response = await goalApi.get('/goals/upcoming', {
      params: { days },
    });
    return response.data;
  }

  validateGoalData(goalData) {
    const errors = [];

    if (!goalData.title || goalData.title.trim().length < 3) {
      errors.push('Título deve ter pelo menos 3 caracteres');
    }

    if (goalData.description && goalData.description.length > 500) {
      errors.push('Descrição não pode ter mais de 500 caracteres');
    }

    if (!['mood', 'exercise', 'wellness', 'social', 'learning', 'personal'].includes(goalData.type)) {
      errors.push('Tipo de meta inválido');
    }

    if (goalData.category && !['daily', 'weekly', 'monthly', 'yearly'].includes(goalData.category)) {
      errors.push('Categoria inválida');
    }

    if (!goalData.targetValue || Number(goalData.targetValue) < 1) {
      errors.push('Valor alvo deve ser maior que 0');
    }

    if (goalData.priority && !['low', 'medium', 'high'].includes(goalData.priority)) {
      errors.push('Prioridade inválida');
    }

    if (!goalData.targetDate || new Date(goalData.targetDate) <= new Date()) {
      errors.push('Data alvo deve ser no futuro');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export default new GoalService();
