import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Modal,
} from 'react-native';
import Header from '../components/Header';

const TIPS_CATEGORIES = [
  {
    id: 'daily',
    name: 'Dicas Diárias',
    icon: '🌟',
    color: '#F59E0B',
    tips: [
      {
        title: 'Respiração Matinal',
        description: 'Comece o dia com 3 respirações profundas',
        content: 'Antes de sair da cama, respire fundo 3 vezes. Inspire pelo nariz por 4 segundos, segure por 4, expire pela boca por 6. Isso ativa seu sistema nervoso parassimpático e prepara seu corpo para o dia.',
        difficulty: 'Fácil',
        duration: '2 min'
      },
      {
        title: 'Gratidão Diária',
        description: 'Escreva 3 coisas pelas quais é grato',
        content: 'Todas as manhãs, escreva 3 coisas pelas quais você é grato. Pode ser algo simples como "café quente" ou "sol brilhando". A gratidão treina seu cérebro para focar no positivo.',
        difficulty: 'Fácil',
        duration: '5 min'
      },
      {
        title: 'Pausa Digital',
        description: 'Desligue notificações por 1 hora',
        content: 'Escolha uma hora do dia para desligar todas as notificações. Use esse tempo para ler, meditar, ou simplesmente estar presente. A desconexão digital é essencial para a saúde mental.',
        difficulty: 'Médio',
        duration: '1 hora'
      },
      {
        title: 'Hidratação Consciente',
        description: 'Beba água com atenção plena',
        content: 'Quando beber água, pare e sinta a sensação. Observe a temperatura, o sabor, como seu corpo reage. Esta prática simples traz você de volta ao momento presente.',
        difficulty: 'Fácil',
        duration: '2 min'
      },
      {
        title: 'Autoelogio',
        description: 'Diga algo gentil para si mesmo',
        content: 'Olhe-se no espelho e diga algo gentil. Pode ser "Você está fazendo o seu melhor" ou "Você merece amor e respeito". Trate-se como trataria um amigo querido.',
        difficulty: 'Médio',
        duration: '1 min'
      }
    ]
  },
  {
    id: 'work',
    name: 'Trabalho e Produtividade',
    icon: '💼',
    color: '#3B82F6',
    tips: [
      {
        title: 'Técnica Pomodoro',
        description: 'Trabalhe em blocos de 25 minutos',
        content: 'Trabalhe por 25 minutos focados, depois faça uma pausa de 5 minutos. A cada 4 blocos, faça uma pausa maior de 15-30 minutos. Isso mantém seu foco e previne o esgotamento.',
        difficulty: 'Médio',
        duration: '25 min'
      },
      {
        title: 'Lista de Prioridades',
        description: 'Organize tarefas por importância',
        content: 'Liste todas as tarefas do dia e classifique por urgência e importância. Comece pelas mais importantes, não pelas mais urgentes. Isso reduz o estresse e aumenta a satisfação.',
        difficulty: 'Fácil',
        duration: '10 min'
      },
      {
        title: 'Pausa Ativa',
        description: 'Movimente-se durante as pausas',
        content: 'Durante as pausas, levante-se e movimente-se. Alongue braços e pernas, faça uma caminhada rápida, ou dance por 2 minutos. O movimento libera endorfinas e reduz o estresse.',
        difficulty: 'Fácil',
        duration: '5 min'
      },
      {
        title: 'Limites Digitais',
        description: 'Estabeleça horários para emails',
        content: 'Defina horários específicos para verificar emails e mensagens. Evite verificar constantemente. Isso reduz a ansiedade e aumenta a concentração nas tarefas importantes.',
        difficulty: 'Médio',
        duration: 'O dia todo'
      },
      {
        title: 'Celebração de Conquistas',
        description: 'Reconheça seus progressos',
        content: 'Ao final de cada dia, escreva 3 coisas que você fez bem. Celebre pequenas conquistas. Isso constrói confiança e motivação para continuar.',
        difficulty: 'Fácil',
        duration: '5 min'
      }
    ]
  },
  {
    id: 'sleep',
    name: 'Sono e Descanso',
    icon: '😴',
    color: '#8B5CF6',
    tips: [
      {
        title: 'Rotina Noturna',
        description: 'Crie uma rotina relaxante',
        content: '1 hora antes de dormir, desligue telas, tome um chá calmante, leia um livro leve, ou ouça música suave. Uma rotina consistente sinaliza ao corpo que é hora de dormir.',
        difficulty: 'Médio',
        duration: '1 hora'
      },
      {
        title: 'Técnica 4-7-8',
        description: 'Respiração para induzir o sono',
        content: 'Deite-se confortavelmente. Inspire pelo nariz por 4 segundos, segure por 7, expire pela boca por 8. Repita até adormecer. Esta técnica acalma o sistema nervoso.',
        difficulty: 'Fácil',
        duration: '5 min'
      },
      {
        title: 'Ambiente do Sono',
        description: 'Otimize seu quarto para dormir',
        content: 'Mantenha o quarto fresco (18-22°C), escuro e silencioso. Use cortinas blackout, tampões de ouvido se necessário, e evite dispositivos eletrônicos no quarto.',
        difficulty: 'Fácil',
        duration: 'Uma vez'
      },
      {
        title: 'Escaneamento Corporal',
        description: 'Relaxamento progressivo',
        content: 'Deite-se e foque em cada parte do corpo, começando pelos dedos dos pés. Sinta o peso de cada parte e relaxe-a completamente. Progrida até o topo da cabeça.',
        difficulty: 'Médio',
        duration: '10 min'
      },
      {
        title: 'Diário do Sono',
        description: 'Registre seus padrões',
        content: 'Anote quando vai dormir, quando acorda, qualidade do sono, e fatores que podem ter afetado. Isso ajuda a identificar padrões e melhorar a qualidade do sono.',
        difficulty: 'Fácil',
        duration: '5 min'
      }
    ]
  },
  {
    id: 'social',
    name: 'Conexões Sociais',
    icon: '👥',
    color: '#10B981',
    tips: [
      {
        title: 'Conversa Significativa',
        description: 'Conecte-se profundamente',
        content: 'Dedique tempo para conversas significativas. Faça perguntas abertas, ouça atentamente, e compartilhe seus sentimentos. Conexões profundas são essenciais para o bem-estar.',
        difficulty: 'Médio',
        duration: '30 min'
      },
      {
        title: 'Gratidão Social',
        description: 'Expresse gratidão aos outros',
        content: 'Regularmente, agradeça às pessoas importantes na sua vida. Pode ser um simples "obrigado" ou uma mensagem mais elaborada. A gratidão fortalece relacionamentos.',
        difficulty: 'Fácil',
        duration: '5 min'
      },
      {
        title: 'Limites Saudáveis',
        description: 'Estabeleça limites claros',
        content: 'Aprenda a dizer "não" quando necessário. Estabeleça limites claros sobre seu tempo e energia. Relacionamentos saudáveis respeitam os limites de todos.',
        difficulty: 'Difícil',
        duration: 'Contínuo'
      },
      {
        title: 'Escuta Ativa',
        description: 'Pratique escutar verdadeiramente',
        content: 'Quando alguém fala, foque completamente no que está sendo dito. Não interrompa, não prepare sua resposta. Apenas escute e valide os sentimentos da pessoa.',
        difficulty: 'Médio',
        duration: 'Varia'
      },
      {
        title: 'Celebração de Outros',
        description: 'Celebre as conquistas alheias',
        content: 'Genuinamente celebre as conquistas e felicidades dos outros. Isso não diminui suas próprias conquistas, mas aumenta a conexão e cria um ambiente positivo.',
        difficulty: 'Fácil',
        duration: '5 min'
      }
    ]
  }
];

export default function Dicas() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTip, setSelectedTip] = useState(null);

  const categories = [
    { id: 'all', name: 'Todas', icon: '🌟' },
    ...TIPS_CATEGORIES
  ];

  const filteredCategories = selectedCategory === 'all' 
    ? TIPS_CATEGORIES 
    : TIPS_CATEGORIES.filter(cat => cat.id === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Dicas de Bem-estar" />
      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Dicas para sua Saúde Mental</Text>
            <Text style={styles.subtitle}>
              Estratégias práticas e científicas para melhorar seu bem-estar diário
            </Text>
          </View>

          {/* Category Filter */}
          <View style={styles.filtersCard}>
            <Text style={styles.filtersTitle}>Categorias</Text>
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
          </View>

          {/* Tips List */}
          <View style={styles.tipsList}>
            {filteredCategories.map((category) => (
              <View key={category.id} style={styles.categoryCard}>
                <View style={styles.categoryHeader}>
                  <View style={styles.categoryIconContainer}>
                    <View style={[styles.categoryIconBackground, { backgroundColor: category.color }]}>
                      <Text style={styles.categoryIconText}>{category.icon}</Text>
                    </View>
                  </View>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.categoryCount}>{category.tips.length} dicas disponíveis</Text>
                  </View>
                </View>
                
                <View style={styles.tipsContainer}>
                  {category.tips.map((tip, idx) => (
                    <TouchableOpacity 
                      key={idx} 
                      style={styles.tipCard}
                      onPress={() => setSelectedTip(tip)}
                    >
                      <View style={styles.tipHeader}>
                        <Text style={styles.tipTitle}>{tip.title}</Text>
                        <View style={styles.tipBadges}>
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{tip.difficulty}</Text>
                          </View>
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{tip.duration}</Text>
                          </View>
                        </View>
                      </View>
                      <Text style={styles.tipDescription}>{tip.description}</Text>
                      <Text style={styles.tipLink}>Ver detalhes →</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Tip Modal */}
        <Modal
          visible={selectedTip !== null}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setSelectedTip(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{selectedTip?.title}</Text>
                <TouchableOpacity
                  onPress={() => setSelectedTip(null)}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.modalBody}>
                <Text style={styles.modalDescription}>{selectedTip?.description}</Text>
                <View style={styles.modalContentBox}>
                  <Text style={styles.modalContentText}>{selectedTip?.content}</Text>
                </View>
              </View>
              
              <View style={styles.modalBadges}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Dificuldade: {selectedTip?.difficulty}</Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Duração: {selectedTip?.duration}</Text>
                </View>
              </View>
              
              <TouchableOpacity
                onPress={() => setSelectedTip(null)}
                style={styles.modalButton}
              >
                <Text style={styles.modalButtonText}>Entendi!</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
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
  tipsList: {
    gap: 24,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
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
  categoryHeader: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
  },
  categoryIconBackground: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIconText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  categoryCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  tipsContainer: {
    padding: 24,
    gap: 16,
  },
  tipCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  tipTitle: {
    fontWeight: '500',
    color: '#1F2937',
    flex: 1,
    marginRight: 8,
  },
  tipBadges: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    backgroundColor: '#EBF8FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#1E40AF',
  },
  tipDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  tipLink: {
    color: '#3B82F6',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    maxWidth: 400,
    width: '100%',
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 24,
    paddingBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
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
    color: '#6B7280',
  },
  modalBody: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  modalDescription: {
    color: '#6B7280',
    marginBottom: 16,
  },
  modalContentBox: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
  },
  modalContentText: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
  },
  modalBadges: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  modalButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
}); 