import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const MoodModal = ({ isOpen, onClose, onMoodSubmit }) => {
  const { user, updateUser } = useAuth();
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [activities, setActivities] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const moods = [
    { value: 1, emoji: '😢', label: 'Muito Triste', color: 'bg-red-500' },
    { value: 2, emoji: '😔', label: 'Triste', color: 'bg-orange-500' },
    { value: 3, emoji: '😐', label: 'Neutro', color: 'bg-yellow-500' },
    { value: 4, emoji: '🙂', label: 'Feliz', color: 'bg-blue-500' },
    { value: 5, emoji: '😄', label: 'Muito Feliz', color: 'bg-green-500' }
  ];

  const activityOptions = [
    { id: 'exercise', label: 'Exercício', icon: '💪' },
    { id: 'meditation', label: 'Meditação', icon: '🧘' },
    { id: 'reading', label: 'Leitura', icon: '📚' },
    { id: 'music', label: 'Música', icon: '🎵' },
    { id: 'social', label: 'Social', icon: '👥' },
    { id: 'work', label: 'Trabalho', icon: '💼' },
    { id: 'sleep', label: 'Sono', icon: '😴' },
    { id: 'food', label: 'Alimentação', icon: '🍎' }
  ];

  const handleActivityToggle = (activityId) => {
    setActivities(prev => 
      prev.includes(activityId) 
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleSubmit = async () => {
    if (!selectedMood) return;

    setIsSubmitting(true);
    
    try {
      const moodEntry = {
        id: Date.now(),
        mood: selectedMood.value,
        note,
        activities: activities.map(id => activityOptions.find(opt => opt.id === id)?.label),
        timestamp: new Date().toISOString(),
        emoji: selectedMood.emoji
      };

      // Simular salvamento
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Atualizar estatísticas do usuário
      const currentStats = user.stats || {};
      const newStats = {
        ...currentStats,
        totalEntries: (currentStats.totalEntries || 0) + 1,
        averageMood: calculateNewAverage(currentStats.averageMood || 0, currentStats.totalEntries || 0, selectedMood.value),
        currentStreak: calculateNewStreak(currentStats.currentStreak || 0)
      };

      updateUser({ stats: newStats });

      if (onMoodSubmit) {
        onMoodSubmit(moodEntry);
      }

      // Reset form
      setSelectedMood(null);
      setNote('');
      setActivities([]);
      onClose();
    } catch (error) {
      console.error('Erro ao salvar humor:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateNewAverage = (currentAvg, totalEntries, newMood) => {
    if (totalEntries === 0) return newMood;
    return ((currentAvg * totalEntries) + newMood) / (totalEntries + 1);
  };

  const calculateNewStreak = (currentStreak) => {
    // Simular cálculo de sequência (em um app real, verificaria a data da última entrada)
    return currentStreak + 1;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Como você está se sentindo?
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Mood Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Selecione seu humor:
            </h3>
            <div className="grid grid-cols-5 gap-3">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedMood?.value === mood.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{mood.emoji}</div>
                  <div className="text-xs text-gray-600">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Activities */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              O que você fez hoje?
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {activityOptions.map((activity) => (
                <button
                  key={activity.id}
                  onClick={() => handleActivityToggle(activity.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    activities.includes(activity.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{activity.icon}</div>
                  <div className="text-xs text-gray-600">{activity.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Alguma observação? (opcional)
            </h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Como foi seu dia? O que te fez sentir assim?"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              disabled={!selectedMood || isSubmitting}
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Salvando...
                </div>
              ) : (
                'Salvar'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodModal;
