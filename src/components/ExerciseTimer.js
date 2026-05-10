import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Dimensions,
  Animated,
  Alert,
  Vibration,
} from 'react-native';
import storageService from '../services/storageService';

const { width, height } = Dimensions.get('window');

const ExerciseTimer = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [exerciseName, setExerciseName] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [exerciseHistory, setExerciseHistory] = useState([]);
  const [currentExercise, setCurrentExercise] = useState(null);
  const [showExerciseList, setShowExerciseList] = useState(false);

  const intervalRef = useRef(null);
  const animationRef = useRef(new Animated.Value(0));

  // Exercícios pré-definidos
  const predefinedExercises = [
    { name: 'Corrida', duration: 1800, type: 'cardio' }, // 30 min
    { name: 'Caminhada', duration: 2700, type: 'cardio' }, // 45 min
    { name: 'Yoga', duration: 1800, type: 'flexibility' }, // 30 min
    { name: 'Meditação', duration: 900, type: 'mindfulness' }, // 15 min
    { name: 'Alongamento', duration: 600, type: 'flexibility' }, // 10 min
    { name: 'HIIT', duration: 1200, type: 'strength' }, // 20 min
    { name: 'Pilates', duration: 1800, type: 'strength' }, // 30 min
    { name: 'Dança', duration: 1500, type: 'cardio' }, // 25 min
  ];

  // Carregar histórico de exercícios
  useEffect(() => {
    loadExerciseHistory();
  }, []);

  const loadExerciseHistory = async () => {
    try {
      const savedHistory = await storageService.getItem('exerciseHistory', []);
      setExerciseHistory(savedHistory);
    } catch (error) {
      console.error('Erro ao carregar histórico de exercícios:', error);
    }
  };

  // Salvar histórico de exercícios
  const saveExerciseHistory = async (newHistory) => {
    try {
      await storageService.setItem('exerciseHistory', newHistory);
    } catch (error) {
      console.error('Erro ao salvar histórico de exercícios:', error);
    }
  };

  // Salvar feedback do exercício
  const saveExerciseFeedback = async (exerciseData, feedbackText) => {
    try {
      const existingFeedback = await storageService.getItem('exerciseFeedback', []);
      const newFeedback = {
        id: Date.now().toString(),
        exercise: exerciseData,
        feedback: feedbackText,
        timestamp: new Date().toISOString(),
      };
      
      const updatedFeedback = [...existingFeedback, newFeedback];
      await storageService.setItem('exerciseFeedback', updatedFeedback);
    } catch (error) {
      console.error('Erro ao salvar feedback:', error);
    }
  };

  // Iniciar exercício
  const startExercise = (exercise) => {
    setCurrentExercise(exercise);
    setExerciseName(exercise.name);
    setTotalTime(exercise.duration);
    setTimeLeft(exercise.duration);
    setIsRunning(true);
    setShowExerciseList(false);
    
    // Iniciar animação
    startAnimation();
    
    // Iniciar timer
    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          completeExercise();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  // Pausar exercício
  const pauseExercise = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    pauseAnimation();
  };

  // Retomar exercício
  const resumeExercise = () => {
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          completeExercise();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    resumeAnimation();
  };

  // Parar exercício
  const stopExercise = () => {
    Alert.alert(
      'Parar Exercício',
      'Tem certeza que deseja parar este exercício?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Parar',
          style: 'destructive',
          onPress: () => {
            setIsRunning(false);
            setTimeLeft(0);
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
            stopAnimation();
            setCurrentExercise(null);
          },
        },
      ]
    );
  };

  // Completar exercício
  const completeExercise = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    stopAnimation();
    
    // Vibrar para notificar
    Vibration.vibrate([500, 200, 500]);
    
    // Adicionar ao histórico
    const exerciseRecord = {
      id: Date.now().toString(),
      name: exerciseName,
      duration: totalTime,
      completedAt: new Date().toISOString(),
      type: currentExercise?.type || 'custom',
    };
    
    const updatedHistory = [exerciseRecord, ...exerciseHistory];
    setExerciseHistory(updatedHistory);
    saveExerciseHistory(updatedHistory);
    
    // Mostrar modal de feedback
    setShowFeedback(true);
    
    // Resetar estado
    setCurrentExercise(null);
    setExerciseName('');
    setTotalTime(0);
    setTimeLeft(0);
  };

  // Iniciar animação
  const startAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animationRef.current, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(animationRef.current, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  // Pausar animação
  const pauseAnimation = () => {
    animationRef.current.stopAnimation();
  };

  // Retomar animação
  const resumeAnimation = () => {
    startAnimation();
  };

  // Parar animação
  const stopAnimation = () => {
    animationRef.current.stopAnimation();
    animationRef.current.setValue(0);
  };

  // Enviar feedback
  const submitFeedback = async () => {
    if (feedback.trim()) {
      await saveExerciseFeedback(currentExercise, feedback.trim());
      setFeedback('');
      setShowFeedback(false);
      Alert.alert('Sucesso', 'Feedback enviado com sucesso!');
    }
  };

  // Formatar tempo
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calcular progresso
  const getProgress = () => {
    if (totalTime === 0) return 0;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  // Obter cor do tipo de exercício
  const getExerciseColor = (type) => {
    const colors = {
      cardio: '#ef4444',
      strength: '#3b82f6',
      flexibility: '#10b981',
      mindfulness: '#8b5cf6',
    };
    return colors[type] || '#6b7280';
  };

  // Obter ícone do tipo de exercício
  const getExerciseIcon = (type) => {
    const icons = {
      cardio: '🏃‍♂️',
      strength: '💪',
      flexibility: '🧘',
      mindfulness: '🧠',
    };
    return icons[type] || '🏋️';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Timer de Exercícios</Text>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => setShowSettings(true)}
        >
          <Text style={styles.settingsButtonText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Timer Principal */}
      <View style={styles.timerContainer}>
        {currentExercise ? (
          <>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseIcon}>
                {getExerciseIcon(currentExercise.type)}
              </Text>
              <Text style={styles.exerciseName}>{exerciseName}</Text>
              <Text style={styles.exerciseType}>{currentExercise.type}</Text>
            </View>

            <View style={styles.timerDisplay}>
              <Text style={styles.timeText}>{formatTime(timeLeft)}</Text>
              <Text style={styles.progressText}>
                {Math.round(getProgress())}% completo
              </Text>
            </View>

            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${getProgress()}%` },
                ]}
              />
            </View>

            <View style={styles.timerControls}>
              {isRunning ? (
                <TouchableOpacity style={styles.pauseButton} onPress={pauseExercise}>
                  <Text style={styles.pauseButtonText}>⏸️ Pausar</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.resumeButton} onPress={resumeExercise}>
                  <Text style={styles.resumeButtonText}>▶️ Retomar</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.stopButton} onPress={stopExercise}>
                <Text style={styles.stopButtonText}>⏹️ Parar</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.noExercise}>
            <Text style={styles.noExerciseIcon}>🏃‍♂️</Text>
            <Text style={styles.noExerciseTitle}>Nenhum exercício ativo</Text>
            <Text style={styles.noExerciseText}>
              Escolha um exercício para começar
            </Text>
            <TouchableOpacity
              style={styles.startButton}
              onPress={() => setShowExerciseList(true)}
            >
              <Text style={styles.startButtonText}>Escolher Exercício</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Lista de Exercícios */}
      <Modal
        visible={showExerciseList}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowExerciseList(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Escolher Exercício</Text>
            <ScrollView style={styles.exerciseList}>
              {predefinedExercises.map((exercise) => (
                <TouchableOpacity
                  key={exercise.name}
                  style={styles.exerciseItem}
                  onPress={() => startExercise(exercise)}
                >
                  <Text style={styles.exerciseItemIcon}>
                    {getExerciseIcon(exercise.type)}
                  </Text>
                  <View style={styles.exerciseItemInfo}>
                    <Text style={styles.exerciseItemName}>{exercise.name}</Text>
                    <Text style={styles.exerciseItemDuration}>
                      {formatTime(exercise.duration)}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.exerciseItemType,
                      { backgroundColor: getExerciseColor(exercise.type) },
                    ]}
                  >
                    <Text style={styles.exerciseItemTypeText}>
                      {exercise.type}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowExerciseList(false)}
            >
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de Feedback */}
      <Modal
        visible={showFeedback}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowFeedback(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.feedbackModal}>
            <Text style={styles.feedbackIcon}>🎉</Text>
            <Text style={styles.feedbackTitle}>Exercício Concluído!</Text>
            <Text style={styles.feedbackSubtitle}>
              Como foi sua experiência com {exerciseName}?
            </Text>
            <TextInput
              style={styles.feedbackInput}
              placeholder="Compartilhe seus pensamentos..."
              value={feedback}
              onChangeText={setFeedback}
              multiline
              numberOfLines={4}
            />
            <View style={styles.feedbackActions}>
              <TouchableOpacity
                style={styles.skipButton}
                onPress={() => setShowFeedback(false)}
              >
                <Text style={styles.skipButtonText}>Pular</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.submitButton}
                onPress={submitFeedback}
              >
                <Text style={styles.submitButtonText}>Enviar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal de Configurações */}
      <Modal
        visible={showSettings}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowSettings(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Configurações</Text>
            
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Vibração</Text>
              <Text style={styles.settingValue}>Ativada</Text>
            </View>
            
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Som</Text>
              <Text style={styles.settingValue}>Ativado</Text>
            </View>
            
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Notificações</Text>
              <Text style={styles.settingValue}>Ativadas</Text>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowSettings(false)}
            >
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Histórico de Exercícios */}
      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>Histórico Recente</Text>
        <ScrollView style={styles.historyList} showsVerticalScrollIndicator={false}>
          {exerciseHistory.slice(0, 5).map((exercise) => (
            <View key={exercise.id} style={styles.historyItem}>
              <Text style={styles.historyIcon}>
                {getExerciseIcon(exercise.type)}
              </Text>
              <View style={styles.historyInfo}>
                <Text style={styles.historyName}>{exercise.name}</Text>
                <Text style={styles.historyDuration}>
                  {formatTime(exercise.duration)}
                </Text>
                <Text style={styles.historyDate}>
                  {new Date(exercise.completedAt).toLocaleDateString('pt-BR')}
                </Text>
              </View>
            </View>
          ))}
          {exerciseHistory.length === 0 && (
            <View style={styles.emptyHistory}>
              <Text style={styles.emptyHistoryText}>
                Nenhum exercício registrado ainda
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  settingsButton: {
    padding: 8,
  },
  settingsButtonText: {
    fontSize: 20,
  },
  timerContainer: {
    backgroundColor: '#ffffff',
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  exerciseInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  exerciseIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  exerciseName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  exerciseType: {
    fontSize: 14,
    color: '#6b7280',
    textTransform: 'capitalize',
  },
  timerDisplay: {
    alignItems: 'center',
    marginBottom: 24,
  },
  timeText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3b82f6',
    fontFamily: 'monospace',
  },
  progressText: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 8,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 4,
  },
  timerControls: {
    flexDirection: 'row',
    gap: 16,
  },
  pauseButton: {
    backgroundColor: '#f59e0b',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  pauseButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resumeButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  resumeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  stopButton: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  stopButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  noExercise: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noExerciseIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  noExerciseTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  noExerciseText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    width: width - 40,
    maxHeight: height * 0.8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  exerciseList: {
    maxHeight: height * 0.6,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  exerciseItemIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  exerciseItemInfo: {
    flex: 1,
  },
  exerciseItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  exerciseItemDuration: {
    fontSize: 14,
    color: '#6b7280',
  },
  exerciseItemType: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  exerciseItemTypeText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  closeButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  feedbackModal: {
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
  feedbackIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  feedbackSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  feedbackInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  feedbackActions: {
    flexDirection: 'row',
    gap: 12,
  },
  skipButton: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  skipButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  settingLabel: {
    fontSize: 16,
    color: '#1f2937',
  },
  settingValue: {
    fontSize: 14,
    color: '#6b7280',
  },
  historySection: {
    flex: 1,
    margin: 16,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  historyList: {
    flex: 1,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  historyIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  historyInfo: {
    flex: 1,
  },
  historyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  historyDuration: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
    marginBottom: 2,
  },
  historyDate: {
    fontSize: 12,
    color: '#6b7280',
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyHistoryText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});

export default ExerciseTimer; 