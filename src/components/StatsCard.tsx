import React from 'react';

interface StatsCardProps {
  stats: {
    totalEntries: number;
    currentStreak: number;
    averageMood: number;
  };
}

export default function StatsCard({ stats }: StatsCardProps) {
  const getMoodEmoji = (mood: number) => {
    if (mood >= 2.5) return "😊";
    if (mood >= 1.5) return "😐";
    return "😔";
  };

  const getStreakMessage = (streak: number) => {
    if (streak === 0) return "Comece sua jornada!";
    if (streak === 1) return "1 dia seguido!";
    if (streak < 7) return `${streak} dias seguidos!`;
    if (streak < 30) return `${streak} dias! Incrível!`;
    return `${streak} dias! Você é incrível!`;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        📊 Suas Estatísticas
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total de Entradas */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">
            {stats.totalEntries}
          </div>
          <div className="text-sm opacity-90">
            Entradas no Diário
          </div>
        </div>

        {/* Sequência Atual */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1">
            {stats.currentStreak}
          </div>
          <div className="text-sm opacity-90">
            {getStreakMessage(stats.currentStreak)}
          </div>
        </div>

        {/* Humor Médio */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-xl text-center">
          <div className="text-2xl font-bold mb-1 flex items-center justify-center">
            {getMoodEmoji(stats.averageMood)}
            <span className="ml-2">{stats.averageMood.toFixed(1)}</span>
          </div>
          <div className="text-sm opacity-90">
            Humor Médio
          </div>
        </div>
      </div>

      {/* Mensagem motivacional baseada nas estatísticas */}
      <div className="mt-4 p-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg border-l-4 border-yellow-500">
        <p className="text-sm text-gray-700">
          {stats.totalEntries === 0 && "Comece registrando como você está se sentindo hoje!"}
          {stats.totalEntries > 0 && stats.currentStreak === 0 && "Que tal manter uma sequência? Registre seu humor hoje!"}
          {stats.currentStreak > 0 && stats.currentStreak < 7 && "Ótimo progresso! Continue mantendo sua sequência!"}
          {stats.currentStreak >= 7 && "Incrível! Você está criando um hábito saudável!"}
        </p>
      </div>
    </div>
  );
} 