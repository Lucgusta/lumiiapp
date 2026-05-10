import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { getStorageData, saveMoodEntry } from '../utils/storage';
import { useTheme } from '../contexts/ThemeContext';

const MOODS = [
  { icon: '😊', label: 'Feliz', value: 3 },
  { icon: '😐', label: 'Neutro', value: 2 },
  { icon: '😔', label: 'Triste', value: 1 }
];

export default function MoodTracker({ onMoodSelect }) {
  const { getThemeClasses } = useTheme();
  const [selectedMood, setSelectedMood] = useState(null);
  const [showMessage, setShowMessage] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  
  const themeClasses = getThemeClasses();

  useEffect(() => {
    // Carregar dados do storage
    const data = getStorageData();
    if (data.entries.length > 0) {
      // Pegar o humor mais recente
      const latestEntry = data.entries[data.entries.length - 1];
      setSelectedMood(latestEntry.mood);
    }
  }, []);

  function handleMoodSelect(moodValue) {
    setSelectedMood(moodValue);
    
    // Salvar entrada no storage
    const entry = {
      id: Date.now(),
      mood: moodValue,
      timestamp: new Date().toISOString(),
      note: ''
    };
    
    saveMoodEntry(entry);
    
    // Chamar callback se fornecido
    if (onMoodSelect) {
      onMoodSelect(moodValue);
    }
    
    // Mostrar mensagem de confirmação
    setShowMessage(true);
    
    // Animar fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    
    setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setShowMessage(false));
    }, 2000);
  }

  const getMoodMessage = (moodValue) => {
    const messages = {
      3: 'Que ótimo que você está feliz! 😊',
      2: 'Está tudo bem, estamos aqui para você! 🤗',
      1: 'É normal se sentir assim. Vamos cuidar de você! 💙'
    };
    return messages[moodValue] || '';
  };

  return (
    <View style={[styles.container, { backgroundColor: themeClasses.card }]}>
      <Text style={[styles.title, { color: themeClasses.text }]}>
        Como você está se sentindo hoje?
      </Text>
      
      <View style={styles.moodsContainer}>
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood.value}
            onPress={() => handleMoodSelect(mood.value)}
            style={[
              styles.moodButton,
              selectedMood === mood.value
                ? { backgroundColor: themeClasses.primary, shadowOpacity: 0.3 }
                : { backgroundColor: themeClasses.button }
            ]}
          >
            <Text style={styles.moodIcon}>{mood.icon}</Text>
            <Text style={[styles.moodLabel, { color: selectedMood === mood.value ? '#FFFFFF' : themeClasses.text }]}>
              {mood.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {showMessage && selectedMood !== null && (
        <Animated.View 
          style={[
            styles.messageContainer,
            { backgroundColor: themeClasses.success },
            { opacity: fadeAnim }
          ]}
        >
          <Text style={styles.messageText}>
            {getMoodMessage(selectedMood)}
          </Text>
        </Animated.View>
      )}

      {selectedMood !== null && !showMessage && (
        <View style={styles.successContainer}>
          <Text style={[styles.successText, { color: themeClasses.textSecondary }]}>
            Humor registrado com sucesso!
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  moodsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 16,
  },
  moodButton: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 8,
    elevation: 3,
    minWidth: 80,
  },
  moodIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  messageContainer: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  messageText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
  },
  successContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  successText: {
    fontSize: 14,
  },
}); 