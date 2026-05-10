import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import Header from '../components/Header';
import ExerciseCard from '../components/ExerciseCard.js';
import ExerciseTimer from '../components/ExerciseTimer';
import { getStorageData, markExerciseCompleted } from '../utils/storage';

const EXERCISES = [
  {
    id: 1,
    title: 'Respiração 4-7-8',
    description: 'Técnica de respiração para relaxamento e redução da ansiedade',
    duration: 5,
    category: 'Respiração',
    difficulty: 'Fácil',
    icon: '🫁',
    benefits: ['Reduz ansiedade', 'Melhora o sono', 'Acalma a mente'],
    steps: [
      'Sente-se confortavelmente com as costas retas',
      'Coloque a ponta da língua atrás dos dentes superiores',
      'Inspire pelo nariz por 4 segundos',
      'Segure a respiração por 7 segundos',
      'Expire pela boca por 8 segundos',
      'Repita o ciclo 4 vezes'
    ],
    tips: 'Concentre-se apenas na sua respiração. Se sua mente divagar, gentilmente traga-a de volta.'
  },
  {
    id: 2,
    title: 'Meditação Mindfulness',
    description: 'Meditação para focar no presente e acalmar a mente',
    duration: 10,
    category: 'Meditação',
    difficulty: 'Médio',
    icon: '🧘',
    benefits: ['Reduz estresse', 'Melhora concentração', 'Aumenta autoconhecimento'],
    steps: [
      'Encontre uma posição confortável (sentado ou deitado)',
      'Feche os olhos suavemente',
      'Foque na sua respiração natural',
      'Observe os pensamentos sem julgá-los',
      'Quando a mente divagar, volte ao foco na respiração',
      'Mantenha-se presente no momento atual'
    ],
    tips: 'Não se preocupe se sua mente divagar. Isso é normal. Apenas observe e volte gentilmente ao foco.'
  },
  {
    id: 3,
    title: 'Relaxamento Muscular Progressivo',
    description: 'Técnica para relaxar cada grupo muscular do corpo',
    duration: 8,
    category: 'Relaxamento',
    difficulty: 'Médio',
    icon: '💪',
    benefits: ['Reduz tensão muscular', 'Melhora o sono', 'Diminui dores'],
    steps: [
      'Deite-se ou sente-se confortavelmente',
      'Tense os músculos dos pés por 5 segundos',
      'Relaxe completamente por 10 segundos',
      'Continue com panturrilhas, coxas, abdômen',
      'Progrida para braços, ombros, pescoço',
      'Termine com o rosto e couro cabeludo'
    ],
    tips: 'Sinta a diferença entre tensão e relaxamento. Aprenda a reconhecer quando está tenso.'
  },
  {
    id: 4,
    title: 'Gratidão Guiada',
    description: 'Exercício de gratidão para melhorar o bem-estar emocional',
    duration: 3,
    category: 'Emocional',
    difficulty: 'Fácil',
    icon: '🙏',
    benefits: ['Aumenta felicidade', 'Reduz depressão', 'Melhora relacionamentos'],
    steps: [
      'Pense em 3 coisas pelas quais você é grato hoje',
      'Escreva ou pense sobre cada uma em detalhes',
      'Sinta a gratidão no seu coração',
      'Agradeça por estar vivo e respirando',
      'Pense em alguém que você ama',
      'Respire profundamente e sinta a paz'
    ],
    tips: 'A gratidão é uma prática poderosa. Quanto mais você pratica, mais coisas encontra para agradecer.'
  },
  {
    id: 5,
    title: 'Visualização Positiva',
    description: 'Técnica de visualização para criar estados emocionais positivos',
    duration: 7,
    category: 'Emocional',
    difficulty: 'Médio',
    icon: '🌈',
    benefits: ['Aumenta confiança', 'Reduz medo', 'Melhora performance'],
    steps: [
      'Encontre um lugar tranquilo e confortável',
      'Feche os olhos e respire profundamente',
      'Imagine um lugar seguro e feliz',
      'Visualize-se alcançando seus objetivos',
      'Sinta as emoções positivas',
      'Mantenha essa sensação por alguns minutos'
    ],
    tips: 'Use todos os seus sentidos na visualização. Quanto mais vívida, mais eficaz será.'
  },
  {
    id: 6,
    title: 'Escaneamento Corporal',
    description: 'Técnica para conectar com seu corpo e identificar tensões',
    duration: 6,
    category: 'Consciência',
    difficulty: 'Fácil',
    icon: '👁️',
    benefits: ['Aumenta consciência corporal', 'Reduz dor', 'Melhora relaxamento'],
    steps: [
      'Deite-se confortavelmente',
      'Comece pelos dedos dos pés',
      'Observe sensações em cada parte',
      'Progrida lentamente pelo corpo',
      'Não julgue, apenas observe',
      'Termine com o topo da cabeça'
    ],
    tips: 'Não tente mudar nada, apenas observe. A consciência por si só pode trazer relaxamento.'
  },
  {
    id: 7,
    title: 'Respiração Quadrada',
    description: 'Técnica de respiração para equilibrar o sistema nervoso',
    duration: 4,
    category: 'Respiração',
    difficulty: 'Médio',
    icon: '⬜',
    benefits: ['Equilibra emoções', 'Melhora foco', 'Reduz estresse'],
    steps: [
      'Sente-se com as costas reta',
      'Inspire por 4 segundos',
      'Segure por 4 segundos',
      'Expire por 4 segundos',
      'Segure por 4 segundos',
      'Repita o ciclo'
    ],
    tips: 'Mantenha a mesma contagem para todas as fases. Isso cria equilíbrio no sistema nervoso.'
  },
  {
    id: 8,
    title: 'Auto-Compaixão',
    description: 'Exercício para desenvolver compaixão por si mesmo',
    duration: 5,
    category: 'Emocional',
    difficulty: 'Médio',
    icon: '🤗',
    benefits: ['Reduz autocrítica', 'Aumenta autoestima', 'Melhora resiliência'],
    steps: [
      'Coloque as mãos sobre o coração',
      'Reconheça que está sofrendo',
      'Lembre-se que sofrer é humano',
      'Ofereça gentileza a si mesmo',
      'Diga palavras de conforto',
      'Sinta a compaixão fluindo'
    ],
    tips: 'Trate-se como trataria um amigo querido. Você merece a mesma gentileza.'
  }
];

const CATEGORIES = [
  { id: 'all', name: 'Todos', icon: '🌟' },
  { id: 'Respiração', name: 'Respiração', icon: '🫁' },
  { id: 'Meditação', name: 'Meditação', icon: '🧘' },
  { id: 'Relaxamento', name: 'Relaxamento', icon: '💪' },
  { id: 'Emocional', name: 'Emocional', icon: '💙' },
  { id: 'Consciência', name: 'Consciência', icon: '👁️' }
];

export default function Exercicios() {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  // Carregar exercícios completados
  useEffect(() => {
    const data = getStorageData();
    const completedIds = data.exercises.filter(ex => ex.completed).map(ex => ex.id);
    setCompletedExercises(completedIds);
  }, []);

  function handleExerciseComplete(exerciseId) {
    // Salvar exercício completado usando o sistema de storage
    markExerciseCompleted(exerciseId);
    
    setCompletedExercises(prev => [...prev, exerciseId]);
    setSelectedExercise(null);
  }

  // Filtrar exercícios
  const filteredExercises = EXERCISES.filter(exercise => {
    const categoryMatch = selectedCategory === 'all' || exercise.category === selectedCategory;
    const difficultyMatch = difficultyFilter === 'all' || exercise.difficulty === difficultyFilter;
    return categoryMatch && difficultyMatch;
  });

  if (selectedExercise) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title={selectedExercise.title} />
        <View style={styles.main}>
          <View style={styles.content}>
            <ExerciseTimer 
              exercise={selectedExercise} 
              onComplete={() => handleExerciseComplete(selectedExercise.id)}
            />
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => setSelectedExercise(null)}
            >
              <Text style={styles.backButtonText}>
                Voltar aos Exercícios
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Exercícios" />
      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Exercícios para a Mente</Text>
            <Text style={styles.subtitle}>
              Escolha um exercício para começar sua jornada de bem-estar mental
            </Text>
          </View>

          {/* Filtros */}
          <View style={styles.filtersCard}>
            <Text style={styles.filtersTitle}>Filtros</Text>
            
            {/* Categorias */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Categoria</Text>
              <View style={styles.categoriesContainer}>
                {CATEGORIES.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() => setSelectedCategory(category.id)}
                    style={[
                      styles.categoryButton,
                      selectedCategory === category.id && styles.categoryButtonActive
                    ]}
                  >
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text style={[
                      styles.categoryText,
                      selectedCategory === category.id && styles.categoryTextActive
                    ]}>
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Dificuldade */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Dificuldade</Text>
              <View style={styles.difficultyContainer}>
                <TouchableOpacity
                  style={[
                    styles.difficultyButton,
                    difficultyFilter === 'all' && styles.difficultyButtonActive
                  ]}
                  onPress={() => setDifficultyFilter('all')}
                >
                  <Text style={[
                    styles.difficultyText,
                    difficultyFilter === 'all' && styles.difficultyTextActive
                  ]}>
                    Todas as dificuldades
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.difficultyButton,
                    difficultyFilter === 'Fácil' && styles.difficultyButtonActive
                  ]}
                  onPress={() => setDifficultyFilter('Fácil')}
                >
                  <Text style={[
                    styles.difficultyText,
                    difficultyFilter === 'Fácil' && styles.difficultyTextActive
                  ]}>
                    Fácil
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.difficultyButton,
                    difficultyFilter === 'Médio' && styles.difficultyButtonActive
                  ]}
                  onPress={() => setDifficultyFilter('Médio')}
                >
                  <Text style={[
                    styles.difficultyText,
                    difficultyFilter === 'Médio' && styles.difficultyTextActive
                  ]}>
                    Médio
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.difficultyButton,
                    difficultyFilter === 'Difícil' && styles.difficultyButtonActive
                  ]}
                  onPress={() => setDifficultyFilter('Difícil')}
                >
                  <Text style={[
                    styles.difficultyText,
                    difficultyFilter === 'Difícil' && styles.difficultyTextActive
                  ]}>
                    Difícil
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          
          {/* Lista de Exercícios */}
          <View style={styles.exercisesList}>
            {filteredExercises.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  Nenhum exercício encontrado com esses filtros.
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedCategory('all');
                    setDifficultyFilter('all');
                  }}
                  style={styles.clearFiltersButton}
                >
                  <Text style={styles.clearFiltersText}>
                    Limpar filtros
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              filteredExercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  isCompleted={completedExercises.includes(exercise.id)}
                  onClick={() => setSelectedExercise(exercise)}
                />
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  main: {
    flex: 1,
  },
  content: {
    padding: 16,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  filtersCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  filtersTitle: {
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  filterSection: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 8,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  categoryButtonActive: {
    backgroundColor: '#3B82F6',
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  categoryText: {
    fontSize: 14,
    color: '#6B7280',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  difficultyContainer: {
    gap: 8,
  },
  difficultyButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  difficultyButtonActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  difficultyText: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
  },
  difficultyTextActive: {
    color: '#FFFFFF',
  },
  exercisesList: {
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    color: '#6B7280',
    marginBottom: 16,
  },
  clearFiltersButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  clearFiltersText: {
    color: '#3B82F6',
    fontSize: 14,
  },
  backButton: {
    backgroundColor: '#6B7280',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
}); 
