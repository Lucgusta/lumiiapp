import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import StatsCard from './StatsCard.js';
import MoodTracker from './MoodTracker.js';
import QuickActions from './QuickActions';
import MoodModal from './MoodModal';
import MoodChart from './MoodChart.js';
import NotificationSystem from './NotificationSystem';
import AchievementSystem from './AchievementSystem';
import AIAnalysis from './AIAnalysis';
import ThemeCustomization from './ThemeCustomization';
import GoalSystem from './GoalSystem';
import WeeklyInsights from './WeeklyInsights';
import RewardSystem from './RewardSystem';
import ActivityFeed from './ActivityFeed';
import GoalTest from './GoalTest';

const { width } = Dimensions.get('window');

const Dashboard = () => {
  const { user } = useAuth();
  const { getThemeClasses } = useTheme();
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedCards, setExpandedCards] = useState({});
  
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

  const toggleCard = (cardId) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const tabs = [
    { id: 'overview', label: 'Visão Geral', icon: '🏠' },
    { id: 'goals', label: 'Metas', icon: '🎯' },
    { id: 'insights', label: 'Insights', icon: '💡' },
    { id: 'rewards', label: 'Recompensas', icon: '🏆' },
    { id: 'charts', label: 'Gráficos', icon: '📊' },
    { id: 'achievements', label: 'Conquistas', icon: '🎖️' },
    { id: 'ai', label: 'Análise IA', icon: '🤖' },
    { id: 'notifications', label: 'Notificações', icon: '🔔' },
    { id: 'theme', label: 'Temas', icon: '🎨' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <View style={styles.overviewContainer}>
            {/* Welcome Card */}
            <View style={[styles.card, styles.welcomeCard]}>
              <View style={styles.welcomeHeader}>
                <View>
                  <Text style={styles.greetingText}>
                    {greeting}, {user?.name?.split(' ')[0] || 'Usuário'}! 👋
                  </Text>
                  <Text style={styles.dateText}>
                    {currentTime.toLocaleDateString('pt-BR', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </Text>
                </View>
                <Text style={styles.welcomeIcon}>🌟</Text>
              </View>
              
              <View style={styles.motivationalContainer}>
                <Text style={styles.motivationalText}>
                  💭 {getMotivationalMessage()}
                </Text>
              </View>
            </View>

            {/* Quick Stats Grid */}
            <View style={styles.statsGrid}>
              {[
                { icon: '📅', label: 'Dias Ativos', value: '7', color: '#3b82f6' },
                { icon: '😊', label: 'Humor Médio', value: '2.4/3', color: '#10b981' },
                { icon: '🏆', label: 'Conquistas', value: '3', color: '#8b5cf6' }
              ].map((stat, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.statCard, { borderLeftColor: stat.color }]}
                  onPress={() => toggleCard(`stat-${index}`)}
                >
                  <View style={styles.statContent}>
                    <Text style={styles.statIcon}>{stat.icon}</Text>
                    <View style={styles.statText}>
                      <Text style={styles.statLabel}>{stat.label}</Text>
                      <Text style={styles.statValue}>{stat.value}</Text>
                    </View>
                  </View>
                  
                  {expandedCards[`stat-${index}`] && (
                    <View style={styles.statDetails}>
                      <Text style={styles.statDetailsText}>
                        {index === 0 && 'Você está ativo há 7 dias consecutivos!'}
                        {index === 1 && 'Seu humor tem melhorado gradualmente.'}
                        {index === 2 && 'Continue assim para desbloquear mais!'}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Quick Actions */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Ações Rápidas</Text>
                <Text style={styles.cardIcon}>⚡</Text>
              </View>
              <QuickActions onMoodSelect={handleMoodSelect} />
            </View>

            {/* Mood Tracker */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Como você está se sentindo?</Text>
                <Text style={styles.cardIcon}>😊</Text>
              </View>
              <MoodTracker />
            </View>

            {/* Progress Overview */}
            <TouchableOpacity
              style={styles.card}
              onPress={() => toggleCard('progress')}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Seu Progresso</Text>
                <Text style={[styles.cardIcon, expandedCards['progress'] && styles.rotatedIcon]}>
                  {expandedCards['progress'] ? '📊' : '📈'}
                </Text>
              </View>
              
              {expandedCards['progress'] && (
                <View style={styles.expandedContent}>
                  <StatsCard />
                </View>
              )}
            </TouchableOpacity>

            {/* Recent Activity */}
            <TouchableOpacity
              style={styles.card}
              onPress={() => toggleCard('activity')}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Atividade Recente</Text>
                <Text style={[styles.cardIcon, expandedCards['activity'] && styles.rotatedIcon]}>
                  {expandedCards['activity'] ? '📝' : '📋'}
                </Text>
              </View>
              
              {expandedCards['activity'] && (
                <View style={styles.expandedContent}>
                  {user?.stats?.totalEntries === 0 ? (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyStateIcon}>🎯</Text>
                      <Text style={styles.emptyStateTitle}>Comece sua jornada!</Text>
                      <Text style={styles.emptyStateText}>
                        Registre seu primeiro humor para começar a acompanhar seu progresso.
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.activityList}>
                      {[
                        { icon: '📊', title: 'Última entrada registrada', subtitle: 'Há 2 dias' },
                        { icon: '💪', title: 'Exercício completado', subtitle: 'Meditação - 10 minutos' },
                        { icon: '🎯', title: 'Nova meta criada', subtitle: 'Meditar por 30 dias' }
                      ].map((activity, index) => (
                        <View key={index} style={styles.activityItem}>
                          <View style={styles.activityIcon}>
                            <Text>{activity.icon}</Text>
                          </View>
                          <View style={styles.activityText}>
                            <Text style={styles.activityTitle}>{activity.title}</Text>
                            <Text style={styles.activitySubtitle}>{activity.subtitle}</Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              )}
            </TouchableOpacity>
          </View>
        );
      case 'goals':
        return (
          <View style={styles.tabContent}>
            <GoalTest />
            <GoalSystem />
          </View>
        );
      case 'insights':
        return <WeeklyInsights />;
      case 'rewards':
        return <RewardSystem />;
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
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Text>
            </View>
            <View>
              <Text style={styles.headerGreeting}>
                {greeting}, {user?.name?.split(' ')[0] || 'Usuário'}! 👋
              </Text>
              <Text style={styles.headerDate}>
                {currentTime.toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.timeText}>
              {currentTime.toLocaleTimeString('pt-BR', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>
                {user?.role === 'admin' ? 'Admin' : 
                 user?.role === 'moderator' ? 'Mod' : 'Usuário'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Navigation Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={[
              styles.tabButton,
              activeTab === tab.id && styles.activeTabButton
            ]}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text style={[
              styles.tabLabel,
              activeTab === tab.id && styles.activeTabLabel
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>

      {/* Mood Modal */}
      <MoodModal 
        isVisible={showMoodModal}
        onClose={() => setShowMoodModal(false)}
        onMoodSubmit={(moodEntry) => {
          console.log('Humor registrado:', moodEntry);
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 16,
    marginBottom: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerGreeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  headerDate: {
    fontSize: 14,
    color: '#6b7280',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  timeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  roleBadge: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleText: {
    fontSize: 12,
    color: '#6b7280',
  },
  tabsContainer: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 16,
  },
  tabsContent: {
    paddingHorizontal: 16,
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
  },
  activeTabButton: {
    backgroundColor: '#3b82f6',
  },
  tabIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  activeTabLabel: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  overviewContainer: {
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  welcomeCard: {
    backgroundColor: '#ffffff',
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  dateText: {
    fontSize: 14,
    color: '#6b7280',
  },
  welcomeIcon: {
    fontSize: 32,
  },
  motivationalContainer: {
    backgroundColor: '#eff6ff',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  motivationalText: {
    fontSize: 14,
    color: '#1e40af',
    fontStyle: 'italic',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  statText: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  statDetailsText: {
    fontSize: 12,
    color: '#6b7280',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  cardIcon: {
    fontSize: 20,
  },
  rotatedIcon: {
    transform: [{ rotate: '180deg' }],
  },
  expandedContent: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyStateIcon: {
    fontSize: 40,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
  },
  activityIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#dbeafe',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 12,
    color: '#6b7280',
  },
  tabContent: {
    gap: 16,
  },
});

export default Dashboard;
