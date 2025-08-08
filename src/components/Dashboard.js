import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import StatsCard from './StatsCard';
import MoodTracker from './MoodTracker';
import QuickActions from './QuickActions';
import MoodModal from './MoodModal';
import MoodChart from './MoodChart';
import NotificationSystem from './NotificationSystem';
import AchievementSystem from './AchievementSystem';
import AIAnalysis from './AIAnalysis';
import ThemeCustomization from './ThemeCustomization';

const Dashboard = () => {
  const { user } = useAuth();
  const { getThemeClasses } = useTheme();
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  
  const themeClasses = getThemeClasses();

  useEffect(() => {
    // Atualizar saudação baseada na hora do dia
    const updateGreeting = () => {
      const hour = currentTime.getHours();
      let greetingText = '';
      
      if (hour < 12) {
        greetingText = 'Bom dia';
      } else if (hour < 18) {
        greetingText = 'Boa tarde';
      } else {
        greetingText = 'Boa noite';
      }
      
      setGreeting(greetingText);
    };

    updateGreeting();
    
    // Atualizar a cada minuto
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, [currentTime]);

  const getMotivationalMessage = () => {
    const messages = [
      "Cada dia é uma nova oportunidade para cuidar da sua saúde mental.",
      "Pequenos passos levam a grandes mudanças. Continue assim!",
      "Seu bem-estar é uma prioridade. Reserve um tempo para você.",
      "Respire fundo e lembre-se: você está fazendo o seu melhor.",
      "A gratidão transforma o que temos em suficiente.",
      "Cada momento de autocuidado é um investimento no seu futuro."
    ];
    
    const today = new Date().getDate();
    return messages[today % messages.length];
  };

  const [showMoodModal, setShowMoodModal] = useState(false);

  const handleMoodSelect = () => {
    setShowMoodModal(true);
  };

  const tabs = [
    { id: 'overview', label: 'Visão Geral', icon: '🏠' },
    { id: 'charts', label: 'Gráficos', icon: '📊' },
    { id: 'achievements', label: 'Conquistas', icon: '🏆' },
    { id: 'ai', label: 'Análise IA', icon: '🤖' },
    { id: 'notifications', label: 'Notificações', icon: '🔔' },
    { id: 'theme', label: 'Temas', icon: '🎨' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Motivational Message */}
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border-l-4 border-yellow-500 p-4 rounded-lg">
              <p className="text-gray-800 font-medium">
                💭 {getMotivationalMessage()}
              </p>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Ações Rápidas
              </h2>
              <QuickActions onMoodSelect={handleMoodSelect} />
            </div>

            {/* Stats Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Seu Progresso
              </h2>
              <StatsCard />
            </div>

            {/* Mood Tracker */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Como você está se sentindo hoje?
              </h2>
              <MoodTracker />
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Atividade Recente
              </h2>
              <div className="space-y-4">
                {user?.stats?.totalEntries === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">🎯</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Comece sua jornada!
                    </h3>
                    <p className="text-gray-600">
                      Registre seu primeiro humor para começar a acompanhar seu progresso.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        📊
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Última entrada registrada
                        </p>
                        <p className="text-xs text-gray-500">
                          Há 2 dias
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        💪
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Exercício completado
                        </p>
                        <p className="text-xs text-gray-500">
                          Meditação - 10 minutos
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'charts':
        return <MoodChart />;
      case 'achievements':
        return <AchievementSystem />;
      case 'ai':
        return <AIAnalysis />;
      case 'notifications':
        return <NotificationSystem />;
      case 'theme':
        return <ThemeCustomization />;
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${themeClasses.background}`}>
      {/* Header Section */}
      <div className={`${themeClasses.surface} shadow-sm ${themeClasses.divider} border-b`}>
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-2xl font-bold ${themeClasses.text}`}>
                {greeting}, {user?.name?.split(' ')[0] || 'Usuário'}! 👋
              </h1>
              <p className={`${themeClasses.textSecondary} mt-1`}>
                {currentTime.toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="text-right">
              <div className={`text-sm ${themeClasses.textMuted}`}>
                {currentTime.toLocaleTimeString('pt-BR', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
              <div className={`text-xs ${themeClasses.textMuted} mt-1`}>
                {user?.role === 'admin' ? 'Administrador' : 
                 user?.role === 'moderator' ? 'Moderador' : 'Usuário'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className={`${themeClasses.surface} ${themeClasses.divider} border-b`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : `border-transparent ${themeClasses.textMuted} hover:${themeClasses.textSecondary} hover:${themeClasses.border}`
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {renderTabContent()}
      </div>

      {/* Mood Modal */}
      <MoodModal 
        isOpen={showMoodModal}
        onClose={() => setShowMoodModal(false)}
        onMoodSubmit={(moodEntry) => {
          console.log('Humor registrado:', moodEntry);
          // Aqui você pode adicionar lógica adicional após o registro do humor
        }}
      />
    </div>
  );
};

export default Dashboard;
