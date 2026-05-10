import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Linking,
} from 'react-native';
import Header from '../components/Header';
import SupportChat from '../components/SupportChat';

const CRISIS_RESOURCES = [
  {
    title: 'CVV - Centro de Valorização da Vida',
    description: 'Atendimento 24h, gratuito e confidencial',
    phone: '188',
    icon: '📞',
    color: '#EF4444',
    available: '24h'
  },
  {
    title: 'SAMU - Serviço de Atendimento Móvel',
    description: 'Emergências médicas e psicológicas',
    phone: '192',
    icon: '🚑',
    color: '#F97316',
    available: '24h'
  },
  {
    title: 'Polícia Militar',
    description: 'Emergências e situações de risco',
    phone: '190',
    icon: '👮',
    color: '#3B82F6',
    available: '24h'
  }
];

const WELLNESS_STRATEGIES = [
  {
    category: 'Ansiedade',
    icon: '😰',
    strategies: [
      {
        title: 'Respiração 4-7-8',
        description: 'Técnica imediata para acalmar',
        steps: [
          'Inspire pelo nariz por 4 segundos',
          'Segure por 7 segundos',
          'Expire pela boca por 8 segundos',
          'Repita 4 vezes'
        ],
        tip: 'Concentre-se apenas na contagem e na respiração.'
      },
      {
        title: 'Grounding (5-4-3-2-1)',
        description: 'Técnica para voltar ao presente',
        steps: [
          '5 coisas que você pode ver',
          '4 coisas que pode tocar',
          '3 sons que pode ouvir',
          '2 cheiros que pode sentir',
          '1 coisa que pode saborear'
        ],
        tip: 'Use seus sentidos para se conectar com o momento presente.'
      },
      {
        title: 'Técnica do Gelo',
        description: 'Para crises de ansiedade intensa',
        steps: [
          'Pegue um cubo de gelo',
          'Segure na palma da mão',
          'Concentre-se na sensação',
          'Observe como derrete',
          'Respire profundamente'
        ],
        tip: 'A sensação física ajuda a focar no presente.'
      }
    ]
  },
  {
    category: 'Estresse',
    icon: '💼',
    strategies: [
      {
        title: 'Pausa de 5 Minutos',
        description: 'Técnica para aliviar estresse no trabalho',
        steps: [
          'Levante-se da cadeira',
          'Alongue braços e pernas',
          'Respire fundo 10 vezes',
          'Beba um copo de água',
          'Volte ao trabalho renovado'
        ],
        tip: 'Faça isso a cada 2 horas de trabalho.'
      },
      {
        title: 'Lista de Prioridades',
        description: 'Organize suas tarefas para reduzir estresse',
        steps: [
          'Liste todas as tarefas do dia',
          'Classifique por urgência',
          'Comece pelas mais importantes',
          'Celebre cada conclusão',
          'Não se culpe por não fazer tudo'
        ],
        tip: 'Foque no que é realmente importante, não no que é urgente.'
      },
      {
        title: 'Técnica da Água',
        description: 'Relaxamento com água',
        steps: [
          'Lave as mãos com água morna',
          'Sinta a temperatura da água',
          'Observe o movimento da água',
          'Respire profundamente',
          'Sinta o relaxamento'
        ],
        tip: 'A água tem propriedades calmantes naturais.'
      }
    ]
  },
  {
    category: 'Sono',
    icon: '😴',
    strategies: [
      {
        title: 'Rotina do Sono',
        description: 'Crie uma rotina relaxante para dormir',
        steps: [
          'Desligue telas 1 hora antes',
          'Tome um chá calmante',
          'Leia um livro leve',
          'Faça alongamentos suaves',
          'Mantenha o quarto fresco e escuro'
        ],
        tip: 'Consistência é mais importante que a duração.'
      },
      {
        title: 'Técnica 4-7-8 para Dormir',
        description: 'Respiração para induzir o sono',
        steps: [
          'Deite-se confortavelmente',
          'Inspire pelo nariz por 4 segundos',
          'Segure por 7 segundos',
          'Expire pela boca por 8 segundos',
          'Repita até adormecer'
        ],
        tip: 'Concentre-se apenas na respiração, não se preocupe se não dormir.'
      },
      {
        title: 'Escaneamento Corporal',
        description: 'Relaxamento progressivo para dormir',
        steps: [
          'Deite-se confortavelmente',
          'Comece pelos dedos dos pés',
          'Relaxe cada parte do corpo',
          'Progrida lentamente',
          'Sinta o peso do corpo'
        ],
        tip: 'Não tente dormir, apenas relaxe.'
      }
    ]
  },
  {
    category: 'Autoestima',
    icon: '💪',
    strategies: [
      {
        title: 'Diário de Conquistas',
        description: 'Registre suas pequenas vitórias',
        steps: [
          'Escreva 3 coisas que fez bem hoje',
          'Celebre pequenos progressos',
          'Releia conquistas antigas',
          'Agradeça por suas qualidades',
          'Seja gentil consigo mesmo'
        ],
        tip: 'Não compare com outros, compare com você mesmo ontem.'
      },
      {
        title: 'Técnica do Espelho',
        description: 'Desenvolva autocompaixão',
        steps: [
          'Olhe-se no espelho',
          'Diga algo gentil para si mesmo',
          'Reconheça suas qualidades',
          'Aceite suas imperfeições',
          'Sorria para si mesmo'
        ],
        tip: 'Trate-se como trataria um amigo querido.'
      },
      {
        title: 'Visualização Positiva',
        description: 'Imagine seu melhor eu',
        steps: [
          'Feche os olhos',
          'Imagine-se confiante',
          'Visualize sucessos futuros',
          'Sinta as emoções positivas',
          'Mantenha essa sensação'
        ],
        tip: 'A mente não distingue entre realidade e imaginação vívida.'
      }
    ]
  }
];

const DAILY_TIPS = [
  'Respire fundo 3 vezes antes de começar o dia',
  'Escreva 3 coisas pelas quais você é grato',
  'Faça uma pausa de 5 minutos a cada hora',
  'Conecte-se com alguém querido hoje',
  'Faça algo que te faz sorrir',
  'Beba água regularmente',
  'Alongue-se por 5 minutos',
  'Desligue notificações por 1 hora',
  'Ouça uma música que te anima',
  'Diga algo gentil para si mesmo'
];

export default function Apoio() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAllTips, setShowAllTips] = useState(false);

  const categories = [
    { id: 'all', name: 'Todos', icon: '🌟' },
    { id: 'Ansiedade', name: 'Ansiedade', icon: '😰' },
    { id: 'Estresse', name: 'Estresse', icon: '💼' },
    { id: 'Sono', name: 'Sono', icon: '😴' },
    { id: 'Autoestima', name: 'Autoestima', icon: '💪' }
  ];

  const filteredStrategies = selectedCategory === 'all' 
    ? WELLNESS_STRATEGIES 
    : WELLNESS_STRATEGIES.filter(strategy => strategy.category === selectedCategory);

  const displayedTips = showAllTips ? DAILY_TIPS : DAILY_TIPS.slice(0, 5);

  const handleCall = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Apoio" />
      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Chat Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Chat com Lumii</Text>
            <SupportChat />
          </View>

          {/* Emergency Section */}
          <View style={styles.emergencyCard}>
            <Text style={styles.emergencyTitle}>Precisa de Ajuda Urgente?</Text>
            <Text style={styles.emergencyDescription}>
              Se você está em crise ou pensando em se machucar, não hesite em buscar ajuda profissional.
            </Text>
            <View style={styles.resourcesList}>
              {CRISIS_RESOURCES.map((resource, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.resourceCard}
                  onPress={() => handleCall(resource.phone)}
                >
                  <View style={[styles.resourceIcon, { backgroundColor: resource.color }]}>
                    <Text style={styles.resourceIconText}>{resource.icon}</Text>
                  </View>
                  <View style={styles.resourceInfo}>
                    <Text style={styles.resourceTitle}>{resource.title}</Text>
                    <Text style={styles.resourceDescription}>{resource.description}</Text>
                  </View>
                  <View style={styles.resourcePhone}>
                    <Text style={styles.phoneNumber}>{resource.phone}</Text>
                    <Text style={styles.phoneAvailable}>{resource.available}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Wellness Strategies */}
          <View style={styles.strategiesCard}>
            <Text style={styles.sectionTitle}>Estratégias de Bem-estar</Text>
            
            {/* Category Filter */}
            <View style={styles.categoriesContainer}>
              {categories.map((category) => (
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

            <View style={styles.strategiesList}>
              {filteredStrategies.map((strategy, idx) => (
                <View key={idx} style={styles.strategyCard}>
                  <View style={styles.strategyHeader}>
                    <Text style={styles.strategyIcon}>{strategy.icon}</Text>
                    <Text style={styles.strategyCategory}>{strategy.category}</Text>
                  </View>
                  
                  <View style={styles.strategiesContainer}>
                    {strategy.strategies.map((item, itemIdx) => (
                      <View key={itemIdx} style={styles.strategyItem}>
                        <Text style={styles.strategyTitle}>{item.title}</Text>
                        <Text style={styles.strategyDescription}>{item.description}</Text>
                        
                        <View style={styles.stepsContainer}>
                          <Text style={styles.stepsTitle}>Passos:</Text>
                          <View style={styles.stepsList}>
                            {item.steps.map((step, stepIdx) => (
                              <View key={stepIdx} style={styles.stepItem}>
                                <Text style={styles.stepNumber}>{stepIdx + 1}.</Text>
                                <Text style={styles.stepText}>{step}</Text>
                              </View>
                            ))}
                          </View>
                        </View>
                        
                        <View style={styles.tipBox}>
                          <View style={styles.tipContentRow}>
                            <Text style={styles.tipIcon}>💡</Text>
                            <Text style={styles.tipText}>{item.tip}</Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Daily Tips */}
          <View style={styles.tipsCard}>
            <Text style={styles.sectionTitle}>Dicas Diárias</Text>
            <View style={styles.tipsList}>
              {displayedTips.map((tip, idx) => (
                <View key={idx} style={styles.tipItem}>
                  <Text style={styles.tipBullet}>💡</Text>
                  <Text style={styles.tipContent}>{tip}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity
              onPress={() => setShowAllTips(!showAllTips)}
              style={styles.tipsToggle}
            >
              <Text style={styles.tipsToggleText}>
                {showAllTips ? 'Ver menos' : 'Ver todas as dicas'}
              </Text>
            </TouchableOpacity>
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
    gap: 24,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  emergencyCard: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    padding: 24,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#991B1B',
    marginBottom: 16,
  },
  emergencyDescription: {
    color: '#B91C1C',
    marginBottom: 16,
  },
  resourcesList: {
    gap: 12,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  resourceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resourceIconText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontWeight: '600',
    color: '#991B1B',
  },
  resourceDescription: {
    fontSize: 14,
    color: '#B91C1C',
  },
  resourcePhone: {
    alignItems: 'flex-end',
  },
  phoneNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#B91C1C',
  },
  phoneAvailable: {
    fontSize: 12,
    color: '#DC2626',
  },
  strategiesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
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
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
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
  strategiesList: {
    gap: 24,
  },
  strategyCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
  },
  strategyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  strategyIcon: {
    fontSize: 24,
  },
  strategyCategory: {
    fontWeight: '600',
    color: '#1F2937',
  },
  strategiesContainer: {
    gap: 16,
  },
  strategyItem: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
  },
  strategyTitle: {
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 8,
  },
  strategyDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  stepsContainer: {
    marginBottom: 12,
  },
  stepsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 8,
  },
  stepsList: {
    gap: 4,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  stepNumber: {
    color: '#3B82F6',
    fontWeight: '500',
    fontSize: 14,
  },
  stepText: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  tipBox: {
    backgroundColor: '#EBF8FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 8,
    padding: 12,
  },
  tipContentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  tipIcon: {
    color: '#1E40AF',
    fontSize: 16,
  },
  tipText: {
    fontSize: 14,
    color: '#1E40AF',
    flex: 1,
  },
  tipsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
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
  tipsList: {
    gap: 12,
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  tipBullet: {
    color: '#F59E0B',
    fontSize: 16,
    marginTop: 2,
  },
  tipContent: {
    color: '#6B7280',
    flex: 1,
  },
  tipsToggle: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  tipsToggleText: {
    color: '#3B82F6',
    fontSize: 14,
  },
}); 
