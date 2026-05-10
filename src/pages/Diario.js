import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MoodTracker from '../components/MoodTracker.js';
import MoodChart from '../components/MoodChart.js';
import { getStorageData, saveMoodEntry } from '../utils/storage';

export default function Diario() {
  const [entries, setEntries] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = () => {
    const data = getStorageData();
    setEntries(data.entries);
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
  };

  const handleSaveEntry = () => {
    if (selectedMood === null) {
      Alert.alert('Atenção', 'Por favor, selecione como você está se sentindo primeiro.');
      return;
    }

    const entry = {
      id: Date.now(),
      mood: selectedMood,
      note: currentNote,
      timestamp: new Date().toISOString()
    };

    saveMoodEntry(entry);
    setCurrentNote('');
    setSelectedMood(null);
    loadEntries();
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMoodEmoji = (mood) => {
    switch (mood) {
      case 3: return '😊';
      case 2: return '😐';
      case 1: return '😔';
      default: return '😐';
    }
  };

  const getMoodText = (mood) => {
    switch (mood) {
      case 3: return 'Muito feliz';
      case 2: return 'Normal';
      case 1: return 'Triste';
      default: return 'Normal';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#EBF4FF', '#E0E7FF']}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>📝 Seu Diário</Text>
            <Text style={styles.subtitle}>
              Registre seus pensamentos e sentimentos
            </Text>
          </View>

          {/* Nova Entrada */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Como você está se sentindo hoje?
            </Text>
            
            <View style={styles.moodSection}>
              <MoodTracker onMoodSelect={handleMoodSelect} />
              {selectedMood !== null && (
                <Text style={styles.moodSelected}>
                  Selecionado: {getMoodEmoji(selectedMood)} {getMoodText(selectedMood)}
                </Text>
              )}
            </View>

            <View style={styles.noteSection}>
              <Text style={styles.label}>
                Quer compartilhar algo mais?
              </Text>
              <TextInput
                value={currentNote}
                onChangeText={setCurrentNote}
                placeholder="Escreva sobre seu dia, sentimentos, ou qualquer coisa que queira registrar..."
                style={styles.textInput}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity
              onPress={handleSaveEntry}
              disabled={selectedMood === null}
              style={[
                styles.saveButton,
                selectedMood === null && styles.saveButtonDisabled
              ]}
            >
              <Text style={[
                styles.saveButtonText,
                selectedMood === null && styles.saveButtonTextDisabled
              ]}>
                Salvar Entrada
              </Text>
            </TouchableOpacity>
          </View>

          {/* Gráfico de Humor */}
          {entries.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                📊 Seu Humor ao Longo do Tempo
              </Text>
              <MoodChart entries={entries} />
            </View>
          )}

          {/* Histórico de Entradas */}
          {entries.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                📚 Histórico de Entradas
              </Text>
              
              <View style={styles.entriesList}>
                {entries.slice(0, 10).map((entry) => (
                  <View key={entry.id} style={styles.entryItem}>
                    <View style={styles.entryHeader}>
                      <View style={styles.entryMood}>
                        <Text style={styles.entryEmoji}>{getMoodEmoji(entry.mood)}</Text>
                        <Text style={styles.entryMoodText}>
                          {getMoodText(entry.mood)}
                        </Text>
                      </View>
                      <Text style={styles.entryDate}>
                        {formatDate(entry.timestamp)}
                      </Text>
                    </View>
                    
                    {entry.note && (
                      <Text style={styles.entryNote}>
                        {entry.note}
                      </Text>
                    )}
                  </View>
                ))}
              </View>

              {entries.length > 10 && (
                <Text style={styles.entriesCount}>
                  Mostrando as 10 entradas mais recentes de {entries.length} total
                </Text>
              )}
            </View>
          )}

          {/* Mensagem quando não há entradas */}
          {entries.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>📝</Text>
              <Text style={styles.emptyTitle}>
                Nenhuma entrada ainda
              </Text>
              <Text style={styles.emptyText}>
                Comece registrando como você está se sentindo hoje!
              </Text>
            </View>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 16,
    paddingBottom: 80,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  moodSection: {
    marginBottom: 16,
  },
  moodSelected: {
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  noteSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    fontSize: 16,
    minHeight: 100,
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButtonTextDisabled: {
    color: '#6B7280',
  },
  entriesList: {
    gap: 16,
  },
  entryItem: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  entryMood: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  entryEmoji: {
    fontSize: 24,
  },
  entryMoodText: {
    fontWeight: '500',
    color: '#1F2937',
  },
  entryDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  entryNote: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 20,
  },
  entriesCount: {
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
    marginTop: 16,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptyText: {
    color: '#6B7280',
    textAlign: 'center',
  },
}); 
