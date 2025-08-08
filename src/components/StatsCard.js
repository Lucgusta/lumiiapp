import React, { useEffect, useState } from 'react';
import { getStorageData } from '../utils/storage';

export default function StatsCard({ stats }) {
  const [localStats, setLocalStats] = useState({
    totalEntries: 0,
    currentStreak: 0,
    averageMood: 0,
    totalExercises: 0
  });

  useEffect(() => {
    // Carregar estatísticas usando o sistema de storage
    const data = getStorageData();
    setLocalStats({
      totalEntries: data.entries.length,
      currentStreak: data.currentStreak,
      averageMood: data.averageMood,
      totalExercises: data.exercises.length
    });
  }, []);

  // Usar stats passadas como prop ou stats locais
  const displayStats = stats || localStats;

  const statItems = [
    {
      label: 'Registros',
      value: displayStats.totalEntries,
      icon: '📝',
      color: 'text-blue-500'
    },
    {
      label: 'Sequência',
      value: `${displayStats.currentStreak} dias`,
      icon: '🔥',
      color: 'text-orange-500'
    },
    {
      label: 'Humor Médio',
      value: displayStats.averageMood > 0 ? `${displayStats.averageMood.toFixed(1)}/3` : 'N/A',
      icon: '😊',
      color: 'text-green-500'
    },
    {
      label: 'Exercícios',
      value: displayStats.totalExercises,
      icon: '🧘',
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4 text-text-primary">Suas Estatísticas</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {statItems.map((item, idx) => (
          <div key={idx} className="text-center p-4 bg-gray-50 rounded-lg">
            <div className={`text-2xl mb-2 ${item.color}`}>
              {item.icon}
            </div>
            <div className="text-xl font-bold text-text-primary mb-1">
              {item.value}
            </div>
            <div className="text-xs text-text-secondary">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-text-secondary">
          Continue usando o app para ver mais estatísticas!
        </p>
      </div>
    </div>
  );
} 