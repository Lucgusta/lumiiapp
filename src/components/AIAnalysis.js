import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AIAnalysis = () => {
  const { user } = useAuth();
  const [analysis, setAnalysis] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [insights, setInsights] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Dados mock para simular análise de IA
  const mockMoodData = [
    { date: '2024-01-15', mood: 4, activities: ['exercise', 'social'], note: 'Dia produtivo no trabalho' },
    { date: '2024-01-16', mood: 3, activities: ['work'], note: 'Reuniões longas, mas consegui terminar o projeto' },
    { date: '2024-01-17', mood: 5, activities: ['social', 'music'], note: 'Encontro com amigos, muito divertido!' },
    { date: '2024-01-18', mood: 2, activities: ['sleep'], note: 'Dormi mal, acordei cansado' },
    { date: '2024-01-19', mood: 4, activities: ['exercise', 'meditation'], note: 'Academia e meditação, me senti bem' },
    { date: '2024-01-20', mood: 3, activities: ['work', 'reading'], note: 'Dia tranquilo, li um pouco' },
    { date: '2024-01-21', mood: 5, activities: ['social', 'music', 'exercise'], note: 'Domingo perfeito com família' }
  ];

  useEffect(() => {
    if (user?.stats?.totalEntries > 0) {
      performAnalysis();
    }
  }, [user, selectedTimeframe]);

  const performAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simular processamento de IA
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analysisResult = generateAIAnalysis();
    setAnalysis(analysisResult);
    
    const recommendationsResult = generateRecommendations(analysisResult);
    setRecommendations(recommendationsResult);
    
    const insightsResult = generateInsights(analysisResult);
    setInsights(insightsResult);
    
    setIsAnalyzing(false);
  };

  const generateAIAnalysis = () => {
    const moodData = mockMoodData;
    const averageMood = moodData.reduce((sum, entry) => sum + entry.mood, 0) / moodData.length;
    
    // Análise de padrões
    const patterns = {
      bestDays: ['Sábado', 'Domingo'],
      worstDays: ['Quarta-feira'],
      bestActivities: ['social', 'exercise'],
      worstActivities: ['work'],
      moodTrend: averageMood > 3.5 ? 'melhorando' : averageMood < 2.5 ? 'precisa atenção' : 'estável',
      consistency: calculateConsistency(moodData),
      triggers: identifyTriggers(moodData)
    };

    return {
      overallScore: Math.round(averageMood * 20), // 0-100
      moodTrend: patterns.moodTrend,
      consistency: patterns.consistency,
      patterns,
      triggers: patterns.triggers,
      summary: generateSummary(averageMood, patterns)
    };
  };

  const calculateConsistency = (data) => {
    const moodValues = data.map(entry => entry.mood);
    const variance = moodValues.reduce((sum, mood) => sum + Math.pow(mood - 3, 2), 0) / moodValues.length;
    return Math.max(0, 100 - (variance * 20)); // Quanto menor a variância, maior a consistência
  };

  const identifyTriggers = (data) => {
    const triggers = {
      positive: ['Encontros sociais', 'Exercícios', 'Música'],
      negative: ['Falta de sono', 'Reuniões longas', 'Estresse no trabalho']
    };
    return triggers;
  };

  const generateSummary = (averageMood, patterns) => {
    if (averageMood >= 4) {
      return "Você está em um excelente momento! Seu humor está consistente e positivo. Continue mantendo as atividades que te fazem bem.";
    } else if (averageMood >= 3) {
      return "Seu humor está estável, mas há espaço para melhorias. Identificamos alguns padrões que podem ajudar você a se sentir ainda melhor.";
    } else {
      return "Detectamos que você pode estar passando por um momento desafiador. Vamos trabalhar juntos para melhorar seu bem-estar.";
    }
  };

  const generateRecommendations = (analysis) => {
    const recommendations = [];
    
    if (analysis.overallScore < 70) {
      recommendations.push({
        id: 'sleep_quality',
        title: 'Melhorar Qualidade do Sono',
        description: 'Baseado nos seus dados, dormir melhor pode aumentar seu humor em 15%',
        priority: 'high',
        category: 'sleep',
        icon: '😴',
        actions: [
          'Estabelecer horário fixo para dormir',
          'Evitar telas 1h antes de dormir',
          'Criar rotina relaxante'
        ]
      });
    }

    if (analysis.patterns.bestActivities.includes('social')) {
      recommendations.push({
        id: 'social_connection',
        title: 'Aumentar Conexões Sociais',
        description: 'Você se sente melhor quando está com pessoas. Que tal planejar mais encontros?',
        priority: 'medium',
        category: 'social',
        icon: '👥',
        actions: [
          'Agendar encontro semanal com amigos',
          'Participar de grupos de interesse',
          'Ligar para familiares regularmente'
        ]
      });
    }

    if (analysis.patterns.worstDays.includes('Quarta-feira')) {
      recommendations.push({
        id: 'midweek_boost',
        title: 'Energia para o Meio da Semana',
        description: 'Quarta-feira é seu dia mais desafiador. Vamos criar estratégias para superar isso!',
        priority: 'high',
        category: 'routine',
        icon: '📅',
        actions: [
          'Planejar algo especial para quarta-feira',
          'Fazer exercícios pela manhã',
          'Preparar refeições favoritas'
        ]
      });
    }

    recommendations.push({
      id: 'gratitude_practice',
      title: 'Prática de Gratidão',
      description: 'Registrar 3 coisas boas por dia pode melhorar seu humor em 20%',
      priority: 'medium',
      category: 'mindfulness',
      icon: '🙏',
      actions: [
        'Criar diário de gratidão',
        'Refletir sobre momentos positivos',
        'Expressar gratidão aos outros'
      ]
    });

    return recommendations;
  };

  const generateInsights = (analysis) => {
    return [
      {
        id: 'mood_pattern',
        title: 'Padrão de Humor Detectado',
        description: 'Seu humor tende a ser melhor nos fins de semana, especialmente quando você pratica exercícios e tem interações sociais.',
        type: 'pattern',
        confidence: 85,
        icon: '📊'
      },
      {
        id: 'activity_impact',
        title: 'Impacto das Atividades',
        description: 'Exercícios e encontros sociais têm o maior impacto positivo no seu humor, aumentando-o em média 1.2 pontos.',
        type: 'correlation',
        confidence: 78,
        icon: '💪'
      },
      {
        id: 'sleep_quality',
        title: 'Qualidade do Sono',
        description: 'Dias com sono ruim resultam em humor 0.8 pontos menor no dia seguinte.',
        type: 'correlation',
        confidence: 72,
        icon: '😴'
      },
      {
        id: 'weekly_rhythm',
        title: 'Ritmo Semanal',
        description: 'Você segue um padrão típico: energia baixa no meio da semana, recuperação no final.',
        type: 'pattern',
        confidence: 68,
        icon: '📅'
      }
    ];
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Análise de IA</h3>
            <p className="text-sm text-gray-600">Insights inteligentes sobre seu bem-estar</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setSelectedTimeframe('week')}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                selectedTimeframe === 'week' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Semana
            </button>
            <button
              onClick={() => setSelectedTimeframe('month')}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                selectedTimeframe === 'month' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Mês
            </button>
          </div>
        </div>

        {isAnalyzing ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Analisando seus dados...</p>
          </div>
        ) : analysis ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-2">📊</div>
              <div className="text-2xl font-bold text-blue-600">{analysis.overallScore}%</div>
              <div className="text-sm text-gray-600">Score Geral</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2">📈</div>
              <div className="text-2xl font-bold text-green-600">{analysis.consistency.toFixed(0)}%</div>
              <div className="text-sm text-gray-600">Consistência</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-2xl font-bold text-purple-600">{analysis.moodTrend}</div>
              <div className="text-sm text-gray-600">Tendência</div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🤖</div>
            <p className="text-gray-600">Clique em "Analisar" para obter insights personalizados</p>
            <button
              onClick={performAnalysis}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Analisar Dados
            </button>
          </div>
        )}
      </div>

      {/* AI Summary */}
      {analysis && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Resumo da IA</h4>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <p className="text-gray-800 leading-relaxed">{analysis.summary}</p>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Recomendações Personalizadas</h4>
          <div className="space-y-4">
            {recommendations.map(recommendation => (
              <div key={recommendation.id} className="border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{recommendation.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-gray-900">{recommendation.title}</h5>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(recommendation.priority)}`}>
                        {recommendation.priority === 'high' ? 'Alta' : 
                         recommendation.priority === 'medium' ? 'Média' : 'Baixa'} Prioridade
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{recommendation.description}</p>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-gray-700">Ações Sugeridas:</p>
                      <ul className="space-y-1">
                        {recommendation.actions.map((action, index) => (
                          <li key={index} className="text-xs text-gray-600 flex items-center">
                            <span className="w-1 h-1 bg-blue-500 rounded-full mr-2"></span>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Insights */}
      {insights.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Insights da IA</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map(insight => (
              <div key={insight.id} className="border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{insight.icon}</div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-gray-900 mb-2">{insight.title}</h5>
                    <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 capitalize">{insight.type}</span>
                      <span className={`text-xs font-medium ${getConfidenceColor(insight.confidence)}`}>
                        {insight.confidence}% confiança
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mood Triggers */}
      {analysis?.triggers && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Gatilhos Identificados</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium text-green-700 mb-3 flex items-center">
                <span className="text-lg mr-2">✅</span>
                Gatilhos Positivos
              </h5>
              <div className="space-y-2">
                {analysis.triggers.positive.map((trigger, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg">
                    <span className="text-green-600">•</span>
                    <span className="text-sm text-gray-700">{trigger}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-medium text-red-700 mb-3 flex items-center">
                <span className="text-lg mr-2">⚠️</span>
                Gatilhos Negativos
              </h5>
              <div className="space-y-2">
                {analysis.triggers.negative.map((trigger, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-red-50 rounded-lg">
                    <span className="text-red-600">•</span>
                    <span className="text-sm text-gray-700">{trigger}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h4>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={performAnalysis}
            className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <div className="text-2xl mb-2">🔄</div>
            <div className="text-sm font-medium text-blue-900">Nova Análise</div>
          </button>
          <button
            onClick={() => {
              // Simular exportar relatório
              alert('Relatório exportado com sucesso!');
            }}
            className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
          >
            <div className="text-2xl mb-2">📄</div>
            <div className="text-sm font-medium text-green-900">Exportar Relatório</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;

