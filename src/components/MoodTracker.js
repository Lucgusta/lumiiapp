import React, { useState, useEffect } from 'react';
import { getStorageData, saveMoodEntry } from '../utils/storage';
import { useTheme } from '../contexts/ThemeContext';

const MOODS = [
  { icon: '😊', label: 'Feliz', value: 3 },
  { icon: '😐', label: 'Neutro', value: 2 },
  { icon: '😔', label: 'Triste', value: 1 }
];

export default function MoodTracker({ onMoodSelect }) {
  const { getThemeClasses } = useTheme();
  const [selectedMood, setSelectedMood] = useState(null);
  const [showMessage, setShowMessage] = useState(false);
  
  const themeClasses = getThemeClasses();

  useEffect(() => {
    // Carregar dados do storage
    const data = getStorageData();
    if (data.entries.length > 0) {
      // Pegar o humor mais recente
      const latestEntry = data.entries[data.entries.length - 1];
      setSelectedMood(latestEntry.mood);
    }
  }, []);

  function handleMoodSelect(moodValue) {
    setSelectedMood(moodValue);
    
    // Salvar entrada no storage
    const entry = {
      id: Date.now(),
      mood: moodValue,
      timestamp: new Date().toISOString(),
      note: ''
    };
    
    saveMoodEntry(entry);
    
    // Chamar callback se fornecido
    if (onMoodSelect) {
      onMoodSelect(moodValue);
    }
    
    // Mostrar mensagem de confirmação
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  }

  const getMoodMessage = (moodValue) => {
    const messages = {
      3: 'Que ótimo que você está feliz! 😊',
      2: 'Está tudo bem, estamos aqui para você! 🤗',
      1: 'É normal se sentir assim. Vamos cuidar de você! 💙'
    };
    return messages[moodValue] || '';
  };

  return (
    <div className={`${themeClasses.card} rounded-lg p-6`}>
      <h3 className={`text-lg font-semibold mb-4 ${themeClasses.text} text-center`}>
        Como você está se sentindo hoje?
      </h3>
      
      <div className="flex justify-center gap-6 mb-4">
        {MOODS.map((mood) => (
          <button
            key={mood.value}
            onClick={() => handleMoodSelect(mood.value)}
            className={`flex flex-col items-center p-4 rounded-lg transition-all duration-200 hover:scale-105 ${
              selectedMood === mood.value
                ? themeClasses.primary + ' shadow-lg'
                : themeClasses.button + ' hover:bg-opacity-80'
            }`}
          >
            <span className="text-3xl mb-2">{mood.icon}</span>
            <span className="text-sm font-medium">{mood.label}</span>
          </button>
        ))}
      </div>

      {showMessage && selectedMood !== null && (
        <div className={`text-center p-3 ${themeClasses.success} rounded-lg animate-fade-in`}>
          {getMoodMessage(selectedMood)}
        </div>
      )}

      {selectedMood !== null && !showMessage && (
        <div className={`text-center text-sm ${themeClasses.textSecondary}`}>
          Humor registrado com sucesso!
        </div>
      )}
    </div>
  );
} 