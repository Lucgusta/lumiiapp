// Sistema de Storage Centralizado para o Lumii App

const STORAGE_KEY = 'lumii_app_data';

// Estrutura padrão dos dados
const defaultData = {
  entries: [],
  currentStreak: 0,
  lastEntryDate: null,
  averageMood: 0,
  exercises: [],
  settings: {
    notifications: true,
    theme: 'light',
    language: 'pt-BR'
  }
};

// Obter dados do localStorage
export const getStorageData = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      // Calcular estatísticas atualizadas
      return {
        ...data,
        averageMood: calculateAverageMood(data.entries),
        currentStreak: calculateCurrentStreak(data.entries)
      };
    }
    return defaultData;
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
    return defaultData;
  }
};

// Salvar dados no localStorage
export const saveStorageData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
  }
};

// Salvar entrada de humor
export const saveMoodEntry = (entry) => {
  const data = getStorageData();
  data.entries.push(entry);
  data.lastEntryDate = new Date().toISOString();
  data.averageMood = calculateAverageMood(data.entries);
  data.currentStreak = calculateCurrentStreak(data.entries);
  saveStorageData(data);
  return data;
};

// Calcular média de humor
const calculateAverageMood = (entries) => {
  if (entries.length === 0) return 0;
  const sum = entries.reduce((acc, entry) => acc + entry.mood, 0);
  return Math.round((sum / entries.length) * 10) / 10;
};

// Calcular sequência atual
const calculateCurrentStreak = (entries) => {
  if (entries.length === 0) return 0;
  
  const sortedEntries = entries
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  let streak = 0;
  let currentDate = new Date();
  
  for (let i = 0; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i].timestamp);
    const daysDiff = Math.floor((currentDate - entryDate) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

// Marcar exercício como concluído
export const markExerciseCompleted = (exerciseId) => {
  const data = getStorageData();
  const exercise = {
    id: exerciseId,
    completedAt: new Date().toISOString(),
    completed: true
  };
  
  // Remover se já existe e adicionar novamente
  data.exercises = data.exercises.filter(ex => ex.id !== exerciseId);
  data.exercises.push(exercise);
  
  saveStorageData(data);
  return data;
};

// Obter exercícios concluídos
export const getCompletedExercises = () => {
  const data = getStorageData();
  return data.exercises.filter(ex => ex.completed);
};

// Limpar todos os dados
export const clearAllData = () => {
  localStorage.removeItem(STORAGE_KEY);
  return defaultData;
};

// Atualizar configurações
export const updateSettings = (newSettings) => {
  const data = getStorageData();
  data.settings = { ...data.settings, ...newSettings };
  saveStorageData(data);
  return data;
};

// Obter configurações
export const getSettings = () => {
  const data = getStorageData();
  return data.settings;
};

// Obter estatísticas
export const getStats = () => {
  const data = getStorageData();
  return {
    totalEntries: data.entries.length,
    currentStreak: data.currentStreak,
    averageMood: data.averageMood,
    completedExercises: data.exercises.filter(ex => ex.completed).length,
    totalExercises: data.exercises.length
  };
}; 