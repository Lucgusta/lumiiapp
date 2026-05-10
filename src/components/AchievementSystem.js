import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
  Animated,
} from 'react-native';
import storageService from '../services/storageService';

const { width, height } = Dimensions.get('window');

const AchievementSystem = () => {
  const [achievements, setAchievements] = useState([]);
  const [level, setLevel] = useState(1);
  const [experience, setExperience] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [newAchievement, setNewAchievement] = useState(null);
  const [celebrationAnimation] = useState(new Animated.Value(0));

  // Configurações de experiência
  const experiencePerLevel = 100;
  const maxLevel = 100;

  // Conquistas disponíveis
  const availableAchievements = [
    {
      id: 'first_entry',
      title: 'Primeiro Passo',
      description: 'Registrou seu primeiro humor',
      icon: '🎯',
      category: 'beginner',
      experienceReward: 10,
      unlocked: false,
    },
    {
      id: 'week_streak',
      title: 'Semana Consistente',
      description: 'Registrou humor por 7 dias seguidos',
      icon: '🔥',
      category: 'consistency',
      experienceReward: 25,
      unlocked: false,
    },
    {
      id: 'mood_improvement',
      title: 'Melhoria Constante',
      description: 'Manteve humor positivo por 5 dias',
      icon: '📈',
      category: 'progress',
      experienceReward: 30,
      unlocked: false,
    },
    {
      id: 'goal_completion',
      title: 'Meta Alcançada',
      description: 'Completou sua primeira meta',
      icon: '🏆',
      category: 'goals',
      experienceReward: 50,
      unlocked: false,
    },
    {
      id: 'insight_master',
      title: 'Mestre dos Insights',
      description: 'Visualizou 10 insights',
      icon: '💡',
      category: 'insights',
      experienceReward: 40,
      unlocked: false,
    },
    {
      id: 'exercise_enthusiast',
      title: 'Entusiasta dos Exercícios',
      description: 'Completou 5 exercícios',
      icon: '💪',
      category: 'exercise',
      experienceReward: 35,
      unlocked: false,
    },
    {
      id: 'social_butterfly',
      title: 'Borboleta Social',
      description: 'Interagiu com 3 recursos de apoio',
      icon: '🦋',
      category: 'social',
      experienceReward: 45,
      unlocked: false,
    },
    {
      id: 'theme_explorer',
      title: 'Explorador de Temas',
      description: 'Testou 3 temas diferentes',
      icon: '🎨',
      category: 'customization',
      experienceReward: 20,
      unlocked: false,
    },
  ];

  // Carregar dados salvos
  useEffect(() => {
    loadAchievementData();
  }, []);

  const loadAchievementData = async () => {
    try {
      const savedAchievements = await storageService.getItem('lumii_achievements', []);
      const savedLevel = await storageService.getItem('lumii_level', 1);
      const savedExperience = await storageService.getItem('lumii_experience', 0);

      setAchievements(savedAchievements);
      setLevel(savedLevel);
      setExperience(savedExperience);
    } catch (error) {
      console.error('Erro ao carregar dados de conquistas:', error);
    }
  };

  // Salvar dados
  const saveAchievementData = async () => {
    try {
      await storageService.setItem('lumii_achievements', achievements);
      await storageService.setItem('lumii_level', level);
      await storageService.setItem('lumii_experience', experience);
    } catch (error) {
      console.error('Erro ao salvar dados de conquistas:', error);
    }
  };

  // Adicionar experiência
  const addExperience = async (amount) => {
    let newExperience = experience + amount;
    let newLevel = level;

    // Verificar se subiu de nível
    while (newExperience >= experiencePerLevel && newLevel < maxLevel) {
      newExperience -= experiencePerLevel;
      newLevel++;
    }

    setExperience(newExperience);
    setLevel(newLevel);

    // Salvar dados
    await saveAchievementData();

    // Verificar conquistas
    checkAchievements(amount);
  };

  // Verificar conquistas
  const checkAchievements = async (experienceGained) => {
    const newAchievements = [];

    // Conquista por experiência
    if (experienceGained >= 50 && !achievements.find(a => a.id === 'experience_master')) {
      newAchievements.push({
        id: 'experience_master',
        title: 'Mestre da Experiência',
        description: 'Ganhou 50+ experiência de uma vez',
        icon: '⭐',
        category: 'special',
        experienceReward: 100,
        unlocked: true,
      });
    }

    // Conquista por nível
    if (level >= 5 && !achievements.find(a => a.id === 'level_5')) {
      newAchievements.push({
        id: 'level_5',
        title: 'Nível 5 Alcançado',
        description: 'Chegou ao nível 5',
        icon: '🚀',
        category: 'milestone',
        experienceReward: 75,
        unlocked: true,
      });
    }

    // Conquista por consistência
    if (level >= 10 && !achievements.find(a => a.id === 'level_10')) {
      newAchievements.push({
        id: 'level_10',
        title: 'Nível 10 Alcançado',
        description: 'Chegou ao nível 10',
        icon: '🌟',
        category: 'milestone',
        experienceReward: 150,
        unlocked: true,
      });
    }

    if (newAchievements.length > 0) {
      const updatedAchievements = [...achievements, ...newAchievements];
      setAchievements(updatedAchievements);
      await storageService.setItem('lumii_achievements', updatedAchievements);

      // Mostrar celebração
      setNewAchievement(newAchievements[0]);
      setShowCelebration(true);
      startCelebrationAnimation();

      // Adicionar experiência das conquistas
      const totalReward = newAchievements.reduce((sum, a) => sum + a.experienceReward, 0);
      await addExperience(totalReward);
    }
  };

  // Iniciar animação de celebração
  const startCelebrationAnimation = () => {
    Animated.sequence([
      Animated.timing(celebrationAnimation, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(celebrationAnimation, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Fechar celebração
  const closeCelebration = () => {
    setShowCelebration(false);
    setNewAchievement(null);
  };

  // Obter progresso para o próximo nível
  const getLevelProgress = () => {
    const progress = (experience / experiencePerLevel) * 100;
    return Math.min(progress, 100);
  };

  // Obter título baseado no nível
  const getTitle = () => {
    if (level >= 50) return 'Lenda Lumii';
    if (level >= 30) return 'Mestre Lumii';
    if (level >= 20) return 'Veterano Lumii';
    if (level >= 10) return 'Experiente Lumii';
    if (level >= 5) return 'Iniciante Lumii';
    return 'Novato Lumii';
  };

  // Obter cor da categoria
  const getCategoryColor = (category) => {
    const colors = {
      beginner: '#10b981',
      consistency: '#3b82f6',
      progress: '#8b5cf6',
      goals: '#f59e0b',
      insights: '#06b6d4',
      exercise: '#ef4444',
      social: '#ec4899',
      customization: '#84cc16',
      special: '#f97316',
      milestone: '#6366f1',
    };
    return colors[category] || '#6b7280';
  };

  // Agrupar conquistas por categoria
  const groupedAchievements = availableAchievements.reduce((groups, achievement) => {
    const category = achievement.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(achievement);
    return groups;
  }, {});

  return (
    <View style={styles.container}>
      {/* Header com nível e experiência */}
      <View style={styles.header}>
        <View style={styles.levelInfo}>
          <Text style={styles.levelText}>Nível {level}</Text>
          <Text style={styles.titleText}>{getTitle()}</Text>
        </View>
        <View style={styles.experienceContainer}>
          <Text style={styles.experienceText}>
            {experience}/{experiencePerLevel} XP
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${getLevelProgress()}%` },
              ]}
            />
          </View>
        </View>
      </View>

      {/* Conquistas */}
      <ScrollView style={styles.achievementsContainer} showsVerticalScrollIndicator={false}>
        {Object.entries(groupedAchievements).map(([category, categoryAchievements]) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
            <View style={styles.achievementsGrid}>
              {categoryAchievements.map((achievement) => {
                const isUnlocked = achievements.find(a => a.id === achievement.id)?.unlocked;
                return (
                  <TouchableOpacity
                    key={achievement.id}
                    style={[
                      styles.achievementCard,
                      isUnlocked && styles.achievementUnlocked,
                    ]}
                    onPress={() => {
                      if (isUnlocked) {
                        setNewAchievement(achievement);
                        setShowCelebration(true);
                      }
                    }}
                  >
                    <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                    <Text style={styles.achievementTitle}>{achievement.title}</Text>
                    <Text style={styles.achievementDescription}>
                      {achievement.description}
                    </Text>
                    <View style={styles.achievementReward}>
                      <Text style={styles.rewardText}>+{achievement.experienceReward} XP</Text>
                    </View>
                    {isUnlocked && (
                      <View style={styles.unlockedBadge}>
                        <Text style={styles.unlockedText}>✓</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Modal de Celebração */}
      <Modal
        visible={showCelebration}
        transparent={true}
        animationType="fade"
        onRequestClose={closeCelebration}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.celebrationModal,
              {
                transform: [
                  {
                    scale: celebrationAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.8, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.celebrationIcon}>🎉</Text>
            <Text style={styles.celebrationTitle}>Nova Conquista!</Text>
            <Text style={styles.celebrationAchievement}>{newAchievement?.title}</Text>
            <Text style={styles.celebrationDescription}>
              {newAchievement?.description}
            </Text>
            <Text style={styles.celebrationReward}>
              +{newAchievement?.experienceReward} XP
            </Text>
            <TouchableOpacity style={styles.celebrationButton} onPress={closeCelebration}>
              <Text style={styles.celebrationButtonText}>Continuar</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  levelInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  levelText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  titleText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  experienceContainer: {
    alignItems: 'center',
  },
  experienceText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 4,
  },
  achievementsContainer: {
    flex: 1,
    padding: 16,
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
    textTransform: 'capitalize',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    width: (width - 48) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementUnlocked: {
    borderColor: '#10b981',
    backgroundColor: '#f0fdf4',
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 16,
  },
  achievementReward: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rewardText: {
    fontSize: 11,
    color: '#1e40af',
    fontWeight: '500',
  },
  unlockedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#10b981',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unlockedText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  celebrationModal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  celebrationIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  celebrationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  celebrationAchievement: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 8,
    textAlign: 'center',
  },
  celebrationDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  celebrationReward: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
    marginBottom: 20,
  },
  celebrationButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  celebrationButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AchievementSystem;
