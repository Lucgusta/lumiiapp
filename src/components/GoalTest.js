import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import storageService from '../services/storageService';

const { width } = Dimensions.get('window');

const GoalTest = () => {
  const [testResults, setTestResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  // Perguntas do teste
  const questions = [
    {
      id: 1,
      question: 'Como você se sente em relação ao seu bem-estar atual?',
      options: [
        { value: 1, label: 'Muito insatisfeito', description: 'Preciso de mudanças significativas' },
        { value: 2, label: 'Insatisfeito', description: 'Posso melhorar em várias áreas' },
        { value: 3, label: 'Neutro', description: 'Estou em um estado intermediário' },
        { value: 4, label: 'Satisfeito', description: 'Estou bem, mas posso melhorar' },
        { value: 5, label: 'Muito satisfeito', description: 'Estou em excelente estado' }
      ]
    },
    {
      id: 2,
      question: 'Com que frequência você pratica exercícios físicos?',
      options: [
        { value: 1, label: 'Nunca', description: 'Não pratico exercícios' },
        { value: 2, label: 'Raramente', description: 'Menos de 1 vez por semana' },
        { value: 3, label: 'Ocasionalmente', description: '1-2 vezes por semana' },
        { value: 4, label: 'Regularmente', description: '3-4 vezes por semana' },
        { value: 5, label: 'Frequentemente', description: '5+ vezes por semana' }
      ]
    },
    {
      id: 3,
      question: 'Como você avalia sua qualidade do sono?',
      options: [
        { value: 1, label: 'Muito ruim', description: 'Dormindo mal constantemente' },
        { value: 2, label: 'Ruim', description: 'Frequentemente não durmo bem' },
        { value: 3, label: 'Regular', description: 'Às vezes durmo bem, às vezes não' },
        { value: 4, label: 'Bom', description: 'Geralmente durmo bem' },
        { value: 5, label: 'Excelente', description: 'Sempre durmo profundamente' }
      ]
    },
    {
      id: 4,
      question: 'Como você gerencia o estresse no dia a dia?',
      options: [
        { value: 1, label: 'Muito mal', description: 'Não consigo lidar com o estresse' },
        { value: 2, label: 'Mal', description: 'Raramente consigo relaxar' },
        { value: 3, label: 'Regular', description: 'Às vezes consigo me acalmar' },
        { value: 4, label: 'Bem', description: 'Geralmente consigo me relaxar' },
        { value: 5, label: 'Muito bem', description: 'Sou muito bom em lidar com estresse' }
      ]
    },
    {
      id: 5,
      question: 'Como você avalia sua alimentação?',
      options: [
        { value: 1, label: 'Muito ruim', description: 'Como muito mal, sem controle' },
        { value: 2, label: 'Ruim', description: 'Frequentemente como alimentos não saudáveis' },
        { value: 3, label: 'Regular', description: 'Às vezes como bem, às vezes mal' },
        { value: 4, label: 'Boa', description: 'Geralmente como de forma saudável' },
        { value: 5, label: 'Excelente', description: 'Sempre como de forma equilibrada' }
      ]
    },
    {
      id: 6,
      question: 'Com que frequência você pratica atividades de relaxamento?',
      options: [
        { value: 1, label: 'Nunca', description: 'Não pratico nenhuma atividade relaxante' },
        { value: 2, label: 'Raramente', description: 'Menos de 1 vez por semana' },
        { value: 3, label: 'Ocasionalmente', description: '1-2 vezes por semana' },
        { value: 4, label: 'Regularmente', description: '3-4 vezes por semana' },
        { value: 5, label: 'Frequentemente', description: '5+ vezes por semana' }
      ]
    },
    {
      id: 7,
      question: 'Como você avalia seus relacionamentos sociais?',
      options: [
        { value: 1, label: 'Muito ruins', description: 'Não tenho relacionamentos saudáveis' },
        { value: 2, label: 'Ruins', description: 'Raramente me conecto com pessoas' },
        { value: 3, label: 'Regulares', description: 'Às vezes me conecto, às vezes não' },
        { value: 4, label: 'Bons', description: 'Geralmente tenho boas conexões' },
        { value: 5, label: 'Excelentes', description: 'Tenho relacionamentos muito saudáveis' }
      ]
    },
    {
      id: 8,
      question: 'Como você se sente em relação ao seu propósito de vida?',
      options: [
        { value: 1, label: 'Perdido', description: 'Não sei qual é meu propósito' },
        { value: 2, label: 'Confuso', description: 'Às vezes me sinto sem direção' },
        { value: 3, label: 'Neutro', description: 'Estou explorando meu propósito' },
        { value: 4, label: 'Claro', description: 'Tenho uma boa ideia do meu propósito' },
        { value: 5, label: 'Muito claro', description: 'Tenho um propósito bem definido' }
      ]
    }
  ];

  // Carregar resultados anteriores
  useEffect(() => {
    loadPreviousResults();
  }, []);

  const loadPreviousResults = async () => {
    try {
      const previousResults = await storageService.getItem('goalTestResults', null);
      if (previousResults) {
        setTestResults(previousResults);
      }
    } catch (error) {
      console.error('Erro ao carregar resultados anteriores:', error);
    }
  };

  // Salvar resultados
  const saveResults = async (results) => {
    try {
      await storageService.setItem('goalTestResults', results);
    } catch (error) {
      console.error('Erro ao salvar resultados:', error);
    }
  };

  // Responder pergunta
  const answerQuestion = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Próxima pergunta
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  // Pergunta anterior
  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  // Calcular resultados
  const calculateResults = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const maxScore = questions.length * 5;
    const percentage = (totalScore / maxScore) * 100;

    let category = '';
    let description = '';
    let recommendations = [];

    if (percentage >= 80) {
      category = 'Excelente';
      description = 'Você está em um estado muito saudável! Continue mantendo seus hábitos positivos.';
      recommendations = [
        'Mantenha sua rotina atual',
        'Explore novos desafios',
        'Compartilhe suas experiências com outros',
        'Continue aprendendo sobre bem-estar'
      ];
    } else if (percentage >= 60) {
      category = 'Bom';
      description = 'Você está bem, mas há espaço para melhorias em algumas áreas.';
      recommendations = [
        'Identifique suas áreas de melhoria',
        'Estabeleça metas específicas',
        'Crie uma rotina mais consistente',
        'Busque apoio quando necessário'
      ];
    } else if (percentage >= 40) {
      category = 'Regular';
      description = 'Há várias áreas que podem ser melhoradas para seu bem-estar.';
      recommendations = [
        'Comece com pequenas mudanças',
        'Foque em uma área por vez',
        'Estabeleça metas realistas',
        'Considere buscar ajuda profissional'
      ];
    } else {
      category = 'Precisa de Melhoria';
      description = 'É importante focar em melhorar seu bem-estar. Pequenas mudanças podem fazer uma grande diferença.';
      recommendations = [
        'Comece com mudanças muito pequenas',
        'Busque apoio profissional',
        'Estabeleça uma rotina básica',
        'Celebre cada pequeno progresso'
      ];
    }

    const results = {
      totalScore,
      maxScore,
      percentage,
      category,
      description,
      recommendations,
      answers,
      completedAt: new Date().toISOString(),
    };

    setTestResults(results);
    saveResults(results);
    setShowResults(true);
  };

  // Reiniciar teste
  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setTestResults(null);
  };

  // Verificar se pode avançar
  const canAdvance = () => {
    return answers[questions[currentQuestion]?.id] !== undefined;
  };

  // Verificar se pode voltar
  const canGoBack = () => {
    return currentQuestion > 0;
  };

  // Obter progresso
  const getProgress = () => {
    return ((currentQuestion + 1) / questions.length) * 100;
  };

  if (showResults && testResults) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Resultados do Teste</Text>
          <Text style={styles.headerSubtitle}>
            Completado em {new Date(testResults.completedAt).toLocaleDateString('pt-BR')}
          </Text>
        </View>

        <ScrollView style={styles.resultsContainer} showsVerticalScrollIndicator={false}>
          {/* Score */}
          <View style={styles.scoreCard}>
            <Text style={styles.scoreTitle}>Seu Score</Text>
            <View style={styles.scoreDisplay}>
              <Text style={styles.scoreNumber}>{testResults.totalScore}</Text>
              <Text style={styles.scoreMax}>/ {testResults.maxScore}</Text>
            </View>
            <Text style={styles.scorePercentage}>
              {Math.round(testResults.percentage)}%
            </Text>
          </View>

          {/* Categoria */}
          <View style={styles.categoryCard}>
            <Text style={styles.categoryTitle}>Categoria</Text>
            <Text style={styles.categoryName}>{testResults.category}</Text>
            <Text style={styles.categoryDescription}>
              {testResults.description}
            </Text>
          </View>

          {/* Recomendações */}
          <View style={styles.recommendationsCard}>
            <Text style={styles.recommendationsTitle}>Recomendações</Text>
            {testResults.recommendations.map((recommendation, index) => (
              <View key={index} style={styles.recommendationItem}>
                <Text style={styles.recommendationBullet}>•</Text>
                <Text style={styles.recommendationText}>{recommendation}</Text>
              </View>
            ))}
          </View>

          {/* Respostas Detalhadas */}
          <View style={styles.answersCard}>
            <Text style={styles.answersTitle}>Suas Respostas</Text>
            {questions.map((question) => (
              <View key={question.id} style={styles.answerItem}>
                <Text style={styles.answerQuestionText}>{question.question}</Text>
                <Text style={styles.answerValue}>
                  {answers[question.id]}/5 - {question.options.find(opt => opt.value === answers[question.id])?.label}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.restartButton} onPress={restartTest}>
            <Text style={styles.restartButtonText}>Fazer Teste Novamente</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Erro ao carregar perguntas</Text>
      </View>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Teste de Bem-estar</Text>
        <Text style={styles.headerSubtitle}>
          Pergunta {currentQuestion + 1} de {questions.length}
        </Text>
        
        {/* Barra de Progresso */}
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${getProgress()}%` },
            ]}
          />
        </View>
      </View>

      {/* Pergunta */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentQ.question}</Text>
      </View>

      {/* Opções */}
      <ScrollView style={styles.optionsContainer} showsVerticalScrollIndicator={false}>
        {currentQ.options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionCard,
              answers[currentQ.id] === option.value && styles.optionCardSelected
            ]}
            onPress={() => answerQuestion(currentQ.id, option.value)}
          >
            <View style={styles.optionHeader}>
              <Text style={styles.optionValue}>{option.value}/5</Text>
              <Text style={styles.optionLabel}>{option.label}</Text>
            </View>
            <Text style={styles.optionDescription}>
              {option.description}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Navegação */}
      <View style={styles.navigation}>
        {canGoBack() && (
          <TouchableOpacity
            style={styles.navButton}
            onPress={previousQuestion}
          >
            <Text style={styles.navButtonText}>← Anterior</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={[
            styles.nextButton,
            !canAdvance() && styles.nextButtonDisabled
          ]}
          onPress={nextQuestion}
          disabled={!canAdvance()}
        >
          <Text style={styles.nextButtonText}>
            {currentQuestion === questions.length - 1 ? 'Finalizar' : 'Próxima →'}
          </Text>
        </TouchableOpacity>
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
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 16,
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
  questionContainer: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    lineHeight: 24,
    textAlign: 'center',
  },
  optionsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  optionCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  optionCardSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#f0f9ff',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  optionValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginRight: 12,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  optionDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  navButton: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  navButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  nextButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsContainer: {
    flex: 1,
    padding: 16,
  },
  scoreCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  scoreMax: {
    fontSize: 24,
    color: '#6b7280',
    marginLeft: 8,
  },
  scorePercentage: {
    fontSize: 20,
    fontWeight: '600',
    color: '#10b981',
  },
  categoryCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 8,
  },
  categoryDescription: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 22,
  },
  recommendationsCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  recommendationsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  recommendationBullet: {
    fontSize: 18,
    color: '#3b82f6',
    marginRight: 12,
    fontWeight: 'bold',
  },
  recommendationText: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 22,
    flex: 1,
  },
  answersCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  answersTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  answerItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  answerQuestionText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 20,
  },
  answerValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  actions: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  restartButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  restartButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 18,
    color: '#ef4444',
    textAlign: 'center',
    marginTop: 100,
  },
});

export default GoalTest;
