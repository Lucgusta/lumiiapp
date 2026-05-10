import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const MoodChart = ({ data = [], period = 'week' }) => {
  const { user } = useAuth();
  const [chartType, setChartType] = useState('line');
  const [selectedPeriod, setSelectedPeriod] = useState(period);

  // Gerar dados mock se não houver dados reais
  const generateMockData = () => {
    const mockData = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      mockData.push({
        date: date.toISOString().split('T')[0],
        mood: Math.floor(Math.random() * 5) + 1,
        activities: ['Exercício', 'Meditação'].slice(0, Math.floor(Math.random() * 2) + 1),
        note: Math.random() > 0.7 ? 'Dia produtivo!' : ''
      });
    }
    
    return mockData;
  };

  const chartData = data.length > 0 ? data : generateMockData();

  const getMoodEmoji = (mood) => {
    const emojis = ['', '😢', '😔', '😐', '🙂', '😄'];
    return emojis[mood] || '😐';
  };

  const getMoodColor = (mood) => {
    const colors = ['', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];
    return colors[mood] || 'bg-gray-500';
  };

  const getMoodLabel = (mood) => {
    const labels = ['', 'Muito Triste', 'Triste', 'Neutro', 'Feliz', 'Muito Feliz'];
    return labels[mood] || 'Neutro';
  };

  const calculateAverageMood = () => {
    if (chartData.length === 0) return 0;
    const sum = chartData.reduce((acc, entry) => acc + entry.mood, 0);
    return (sum / chartData.length).toFixed(1);
  };

  const getTrend = () => {
    if (chartData.length < 2) return 'stable';
    const recent = chartData.slice(-3);
    const older = chartData.slice(-6, -3);
    
    const recentAvg = recent.reduce((acc, entry) => acc + entry.mood, 0) / recent.length;
    const olderAvg = older.reduce((acc, entry) => acc + entry.mood, 0) / older.length;
    
    if (recentAvg > olderAvg + 0.5) return 'improving';
    if (recentAvg < olderAvg - 0.5) return 'declining';
    return 'stable';
  };

  const renderLineChart = () => (
    <div className="relative h-48 bg-gray-50 rounded-lg p-4">
      <div className="flex items-end justify-between h-32 mb-4">
        {chartData.map((entry, index) => {
          const height = (entry.mood / 5) * 100;
          return (
            <div key={index} className="flex flex-col items-center">
              <div className="relative">
                <div 
                  className={`w-8 ${getMoodColor(entry.mood)} rounded-t-lg transition-all duration-300 hover:scale-110`}
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity">
                    {getMoodLabel(entry.mood)}
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-600 mt-2">
                {new Date(entry.date).toLocaleDateString('pt-BR', { weekday: 'short' })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderCalendarChart = () => (
    <div className="grid grid-cols-7 gap-1">
      {chartData.map((entry, index) => (
        <div key={index} className="aspect-square">
          <div className={`w-full h-full ${getMoodColor(entry.mood)} rounded-lg flex items-center justify-center text-white text-lg hover:scale-110 transition-transform cursor-pointer`}>
            {getMoodEmoji(entry.mood)}
          </div>
        </div>
      ))}
    </div>
  );

  const renderRadarChart = () => (
    <div className="relative h-48 bg-gray-50 rounded-lg p-4">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">{getMoodEmoji(Math.round(calculateAverageMood()))}</div>
          <div className="text-sm text-gray-600">Humor Médio</div>
          <div className="text-2xl font-bold text-gray-900">{calculateAverageMood()}/5</div>
        </div>
      </div>
    </div>
  );

  const getTrendIcon = () => {
    const trend = getTrend();
    switch (trend) {
      case 'improving': return '📈';
      case 'declining': return '📉';
      default: return '➡️';
    }
  };

  const getTrendText = () => {
    const trend = getTrend();
    switch (trend) {
      case 'improving': return 'Melhorando';
      case 'declining': return 'Precisa de atenção';
      default: return 'Estável';
    }
  };

  const getTrendColor = () => {
    const trend = getTrend();
    switch (trend) {
      case 'improving': return 'text-green-600';
      case 'declining': return 'text-red-600';
      default: return 'text-blue-600';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 p-6 max-w-3xl mx-auto transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100">Seu Progresso</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Acompanhe sua jornada de bem-estar</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{getTrendIcon()}</span>
          <span className={`text-sm font-medium ${getTrendColor()}`}>{getTrendText()}</span>
        </div>
      </div>
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between mb-4 gap-2">
        <div className="flex space-x-2">
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              chartType === 'line' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Linha
          </button>
          <button
            onClick={() => setChartType('calendar')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              chartType === 'calendar' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Calendário
          </button>
          <button
            onClick={() => setChartType('radar')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              chartType === 'radar' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Resumo
          </button>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              selectedPeriod === 'week' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Semana
          </button>
          <button
            onClick={() => setSelectedPeriod('month')}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              selectedPeriod === 'month' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            Mês
          </button>
        </div>
      </div>
      {/* Chart */}
      <div className="mb-6">
        {chartType === 'line' && renderLineChart()}
        {chartType === 'calendar' && renderCalendarChart()}
        {chartType === 'radar' && renderRadarChart()}
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{chartData.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Dias Registrados</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{calculateAverageMood()}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Humor Médio</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{chartData.filter(entry => entry.mood >= 4).length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Dias Positivos</div>
        </div>
      </div>
      {/* Recent Entries */}
      <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Entradas Recentes</h4>
        <div className="space-y-2">
          {chartData.slice(-3).reverse().map((entry, index) => (
            <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className={`w-8 h-8 ${getMoodColor(entry.mood)} rounded-full flex items-center justify-center text-white`}>
                {getMoodEmoji(entry.mood)}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {new Date(entry.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' })}
                </div>
                {entry.note && (
                  <div className="text-xs text-gray-600 dark:text-gray-400">{entry.note}</div>
                )}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{getMoodLabel(entry.mood)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodChart; 