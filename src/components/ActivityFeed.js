import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ICONS = {
  mood: '🙂',
  exercise: '💪',
  goal: '🎯',
  reward: '🏆',
};

const ActivityFeed = () => {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get('/api/analytics/activity-feed');
        setFeed(res.data.feed || []);
      } catch (err) {
        setError('Erro ao carregar feed de atividades');
      } finally {
        setLoading(false);
      }
    };
    fetchFeed();
  }, []);

  if (loading) return <div className="text-center py-8 text-gray-500 dark:text-gray-400 animate-pulse">Carregando feed...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error}</div>;
  if (!feed.length) return <div className="text-center py-8 text-gray-400 dark:text-gray-500">Nenhuma atividade encontrada.</div>;

  return (
    <div className="activity-feed w-full max-w-2xl mx-auto">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100 text-center">Feed de Atividades</h2>
      <ul className="space-y-4">
        {feed.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 sm:p-6 border border-gray-100 dark:border-gray-700 transition hover:shadow-lg group"
          >
            <span className="text-3xl sm:text-4xl mr-4 flex-shrink-0 mt-1 select-none">
              {item.icon || ICONS[item.type] || '🔔'}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 dark:text-gray-100 text-base sm:text-lg mb-1">
                {item.title}
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-2">
                {new Date(item.date).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })}
              </div>
              {item.description && (
                <div className="text-gray-700 dark:text-gray-200 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeed;
