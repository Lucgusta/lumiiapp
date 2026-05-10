import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getStorageData } from '../utils/storage';

export default function StatsCard({ stats }) {
  const [localStats, setLocalStats] = useState({
    totalEntries: 0,
    currentStreak: 0,
    averageMood: 0,
    totalExercises: 0
  });

  useEffect(() => {
    // Carregar estatísticas usando o sistema de storage
    const data = getStorageData();
    setLocalStats({
      totalEntries: data.entries.length,
      currentStreak: data.currentStreak,
      averageMood: data.averageMood,
      totalExercises: data.exercises.length
    });
  }, []);

  // Usar stats passadas como prop ou stats locais
  const displayStats = stats || localStats;

  const statItems = [
    {
      label: 'Registros',
      value: displayStats.totalEntries,
      icon: '📝',
      color: '#3B82F6'
    },
    {
      label: 'Sequência',
      value: `${displayStats.currentStreak} dias`,
      icon: '🔥',
      color: '#F97316'
    },
    {
      label: 'Humor Médio',
      value: displayStats.averageMood > 0 ? `${displayStats.averageMood.toFixed(1)}/3` : 'N/A',
      icon: '😊',
      color: '#10B981'
    },
    {
      label: 'Exercícios',
      value: displayStats.totalExercises,
      icon: '🧘',
      color: '#8B5CF6'
    }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suas Estatísticas</Text>
      <View style={styles.statsGrid}>
        {statItems.map((item, idx) => (
          <View key={idx} style={styles.statItem}>
            <Text style={[styles.statIcon, { color: item.color }]}>{item.icon}</Text>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Continue usando o app para ver mais estatísticas!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statItem: {
    flex: 1,
    minWidth: 80,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  footer: {
    marginTop: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
  },
}); 