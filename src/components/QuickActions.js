import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

const QuickActions = ({ onMoodSelect }) => {
  const navigation = useNavigation();
  const { user } = useAuth();

  const handleAction = (action) => {
    switch (action.id) {
      case 'mood':
        // Abrir modal de humor ou navegar para página de humor
        if (onMoodSelect) {
          onMoodSelect();
        } else {
          navigation.navigate('Diario');
        }
        break;
      case 'exercise':
        navigation.navigate('Exercicios');
        break;
      case 'journal':
        navigation.navigate('Diario');
        break;
      case 'support':
        navigation.navigate('Apoio');
        break;
      case 'tips':
        navigation.navigate('Dicas');
        break;
      default:
        break;
    }
  };

  const getQuickActions = () => [
    {
      id: 'mood',
      title: 'Registrar Humor',
      icon: '😊',
      colors: ['#3B82F6', '#2563EB'],
      description: 'Como você está se sentindo hoje?',
      badge: user?.stats?.totalEntries > 0 ? `${user.stats.totalEntries} entradas` : null
    },
    {
      id: 'exercise',
      title: 'Exercícios',
      icon: '💪',
      colors: ['#10B981', '#059669'],
      description: 'Atividades para relaxar e energizar',
      badge: user?.stats?.totalExercises > 0 ? `${user.stats.totalExercises} completados` : null
    },
    {
      id: 'journal',
      title: 'Diário',
      icon: '📝',
      colors: ['#8B5CF6', '#7C3AED'],
      description: 'Reflita sobre seu dia',
      badge: user?.stats?.currentStreak > 0 ? `${user.stats.currentStreak} dias seguidos` : null
    },
    {
      id: 'support',
      title: 'Apoio',
      icon: '🤝',
      colors: ['#F97316', '#EA580C'],
      description: 'Conecte-se com outros',
      badge: null
    },
    {
      id: 'tips',
      title: 'Dicas',
      icon: '💡',
      colors: ['#F59E0B', '#D97706'],
      description: 'Dicas para bem-estar mental',
      badge: null
    }
  ];

  return (
    <View style={styles.container}>
      {getQuickActions().map((action) => (
        <TouchableOpacity
          key={action.id}
          onPress={() => handleAction(action)}
          style={styles.actionButton}
        >
          <LinearGradient
            colors={action.colors}
            style={styles.iconContainer}
          >
            <Text style={styles.icon}>{action.icon}</Text>
          </LinearGradient>
          <Text style={styles.title}>
            {action.title}
          </Text>
          <Text style={styles.description}>
            {action.description}
          </Text>
          {action.badge && (
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>
                {action.badge}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    flex: 1,
    minWidth: 120,
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    fontWeight: '600',
    color: '#1F2937',
    fontSize: 14,
    marginBottom: 4,
    textAlign: 'center',
  },
  description: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 16,
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#1E40AF',
    fontSize: 12,
  },
});

export default QuickActions;
