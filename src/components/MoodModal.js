import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Modal,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';

const MoodModal = ({ isVisible, onClose, onMoodSubmit }) => {
  const { user, updateUser } = useAuth();
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [activities, setActivities] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const moods = [
    { value: 1, emoji: '😢', label: 'Muito Triste', color: '#EF4444' },
    { value: 2, emoji: '😔', label: 'Triste', color: '#F97316' },
    { value: 3, emoji: '😐', label: 'Neutro', color: '#F59E0B' },
    { value: 4, emoji: '🙂', label: 'Feliz', color: '#3B82F6' },
    { value: 5, emoji: '😄', label: 'Muito Feliz', color: '#10B981' }
  ];

  const activityOptions = [
    { id: 'exercise', label: 'Exercício', icon: '💪' },
    { id: 'meditation', label: 'Meditação', icon: '🧘' },
    { id: 'reading', label: 'Leitura', icon: '📚' },
    { id: 'music', label: 'Música', icon: '🎵' },
    { id: 'social', label: 'Social', icon: '👥' },
    { id: 'work', label: 'Trabalho', icon: '💼' },
    { id: 'sleep', label: 'Sono', icon: '😴' },
    { id: 'food', label: 'Alimentação', icon: '🍎' }
  ];

  const handleActivityToggle = (activityId) => {
    setActivities(prev => 
      prev.includes(activityId) 
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const handleSubmit = async () => {
    if (!selectedMood) return;

    setIsSubmitting(true);
    
    try {
      const moodEntry = {
        id: Date.now(),
        mood: selectedMood.value,
        note,
        activities: activities.map(id => activityOptions.find(opt => opt.id === id)?.label),
        timestamp: new Date().toISOString(),
        emoji: selectedMood.emoji
      };

      // Simular salvamento
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Atualizar estatísticas do usuário
      const currentStats = user.stats || {};
      const newStats = {
        ...currentStats,
        totalEntries: (currentStats.totalEntries || 0) + 1,
        averageMood: calculateNewAverage(currentStats.averageMood || 0, currentStats.totalEntries || 0, selectedMood.value),
        currentStreak: calculateNewStreak(currentStats.currentStreak || 0)
      };

      updateUser({ stats: newStats });

      if (onMoodSubmit) {
        onMoodSubmit(moodEntry);
      }

      // Reset form
      setSelectedMood(null);
      setNote('');
      setActivities([]);
      onClose();
    } catch (error) {
      console.error('Erro ao salvar humor:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateNewAverage = (currentAvg, totalEntries, newMood) => {
    if (totalEntries === 0) return newMood;
    return ((currentAvg * totalEntries) + newMood) / (totalEntries + 1);
  };

  const calculateNewStreak = (currentStreak) => {
    // Simular cálculo de sequência (em um app real, verificaria a data da última entrada)
    return currentStreak + 1;
  };

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              Como você está se sentindo?
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Mood Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Selecione seu humor:
              </Text>
              <View style={styles.moodsGrid}>
                {moods.map((mood) => (
                  <TouchableOpacity
                    key={mood.value}
                    onPress={() => setSelectedMood(mood)}
                    style={[
                      styles.moodButton,
                      selectedMood?.value === mood.value && styles.moodButtonSelected
                    ]}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text style={[
                      styles.moodLabel,
                      selectedMood?.value === mood.value && styles.moodLabelSelected
                    ]}>
                      {mood.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Activities */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                O que você fez hoje?
              </Text>
              <View style={styles.activitiesGrid}>
                {activityOptions.map((activity) => (
                  <TouchableOpacity
                    key={activity.id}
                    onPress={() => handleActivityToggle(activity.id)}
                    style={[
                      styles.activityButton,
                      activities.includes(activity.id) && styles.activityButtonSelected
                    ]}
                  >
                    <Text style={styles.activityIcon}>{activity.icon}</Text>
                    <Text style={[
                      styles.activityLabel,
                      activities.includes(activity.id) && styles.activityLabelSelected
                    ]}>
                      {activity.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Note */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Alguma observação? (opcional)
              </Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Como foi seu dia? O que te fez sentir assim?"
                style={styles.textInput}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={onClose}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={!selectedMood || isSubmitting}
                style={[
                  styles.submitButton,
                  (!selectedMood || isSubmitting) && styles.submitButtonDisabled
                ]}
              >
                {isSubmitting ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color="#FFFFFF" />
                    <Text style={styles.loadingText}>Salvando...</Text>
                  </View>
                ) : (
                  <Text style={styles.submitButtonText}>Salvar</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
    maxWidth: 400,
    width: '100%',
    maxHeight: '90%',
  },
  header: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
    marginRight: 16,
  },
  closeButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#9CA3AF',
  },
  content: {
    padding: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  moodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodButton: {
    flex: 1,
    minWidth: 60,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  moodButtonSelected: {
    borderColor: '#3B82F6',
    backgroundColor: '#EBF8FF',
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  moodLabelSelected: {
    color: '#1E40AF',
  },
  activitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  activityButton: {
    flex: 1,
    minWidth: 70,
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  activityButtonSelected: {
    borderColor: '#3B82F6',
    backgroundColor: '#EBF8FF',
  },
  activityIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  activityLabel: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
  },
  activityLabelSelected: {
    color: '#1E40AF',
  },
  textInput: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
    minHeight: 80,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '500',
  },
  submitButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
});

export default MoodModal;
