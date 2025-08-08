import React from 'react';

interface MoodEntry {
  id: number;
  mood: number;
  timestamp: string;
  note?: string;
}

interface MoodChartProps {
  entries: MoodEntry[];
}

export default function MoodChart({ entries }: MoodChartProps) {
  // Agrupar entradas por dia
  const entriesByDay = entries.reduce((acc, entry) => {
    const date = new Date(entry.timestamp).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(entry);
    return acc;
  }, {} as Record<string, MoodEntry[]>);

  // Calcular média de humor por dia
  const dailyAverages = Object.entries(entriesByDay).map(([date, dayEntries]) => {
    const averageMood = dayEntries.reduce((sum, entry) => sum + entry.mood, 0) / dayEntries.length;
    return {
      date,
      averageMood: Math.round(averageMood * 10) / 10,
      count: dayEntries.length
    };
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Pegar os últimos 7 dias
  const last7Days = dailyAverages.slice(-7);

  const getMoodColor = (mood: number) => {
    if (mood >= 2.5) return 'bg-green-500';
    if (mood >= 1.5) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getMoodEmoji = (mood: number) => {
    if (mood >= 2.5) return '😊';
    if (mood >= 1.5) return '😐';
    return '😔';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit'
    });
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Nenhum dado para mostrar ainda</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Gráfico de Barras */}
      <div className="flex items-end justify-between h-32 gap-2">
        {last7Days.map((day, index) => (
          <div key={day.date} className="flex flex-col items-center flex-1">
            <div className="relative w-full">
              <div
                className={`${getMoodColor(day.averageMood)} rounded-t-lg transition-all duration-300 hover:opacity-80`}
                style={{
                  height: `${(day.averageMood / 3) * 100}%`,
                  minHeight: '20px'
                }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium">
                  {day.averageMood}
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2 text-center">
              {formatDate(day.date)}
            </div>
            {day.count > 1 && (
              <div className="text-xs text-gray-400">
                {day.count} entradas
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Legenda */}
      <div className="flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>😊 Feliz (2.5-3.0)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span>😐 Normal (1.5-2.4)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span>😔 Triste (1.0-1.4)</span>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-gray-800">
            {entries.length}
          </div>
          <div className="text-sm text-gray-600">
            Total de Entradas
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-lg font-semibold text-gray-800">
            {last7Days.length}
          </div>
          <div className="text-sm text-gray-600">
            Dias Registrados
          </div>
        </div>
      </div>

      {/* Tendência */}
      {last7Days.length >= 2 && (
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-sm text-blue-800">
            <strong>Tendência:</strong> {
              last7Days[last7Days.length - 1].averageMood > last7Days[last7Days.length - 2].averageMood
                ? 'Seu humor está melhorando! 📈'
                : last7Days[last7Days.length - 1].averageMood < last7Days[last7Days.length - 2].averageMood
                ? 'Seu humor diminuiu um pouco 📉'
                : 'Seu humor está estável 📊'
            }
          </div>
        </div>
      )}
    </div>
  );
} 