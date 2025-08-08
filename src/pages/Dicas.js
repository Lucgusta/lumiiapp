import React, { useState } from 'react';
import Header from '../components/Header';

const TIPS_CATEGORIES = [
  {
    id: 'daily',
    name: 'Dicas Diárias',
    icon: '🌟',
    color: 'bg-yellow-500',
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
    color: 'bg-blue-500',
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
    color: 'bg-purple-500',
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
    color: 'bg-green-500',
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
    <div className="min-h-screen bg-background flex flex-col">
      <Header title="Dicas de Bem-estar" />
      <main className="flex-1 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Dicas para sua Saúde Mental</h2>
            <p className="text-text-secondary">
              Estratégias práticas e científicas para melhorar seu bem-estar diário
            </p>
          </div>

          {/* Category Filter */}
          <div className="bg-surface rounded-lg p-4 shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold text-text-primary mb-3">Categorias</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-1">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tips List */}
          <div className="space-y-6">
            {filteredCategories.map((category) => (
              <div key={category.id} className="bg-surface rounded-lg shadow-sm border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${category.color} text-white rounded-full flex items-center justify-center`}>
                      <span className="text-lg">{category.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">{category.name}</h3>
                      <p className="text-sm text-text-secondary">{category.tips.length} dicas disponíveis</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid gap-4">
                    {category.tips.map((tip, idx) => (
                      <div 
                        key={idx} 
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => setSelectedTip(tip)}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-text-primary">{tip.title}</h4>
                          <div className="flex gap-2">
                            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                              {tip.difficulty}
                            </span>
                            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">
                              {tip.duration}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-text-secondary mb-3">{tip.description}</p>
                        <button className="text-primary hover:underline text-sm">
                          Ver detalhes →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tip Modal */}
        {selectedTip && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-text-primary">{selectedTip.title}</h2>
                  <button
                    onClick={() => setSelectedTip(null)}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="mb-4">
                  <p className="text-text-secondary mb-4">{selectedTip.description}</p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-text-primary whitespace-pre-line">{selectedTip.content}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    Dificuldade: {selectedTip.difficulty}
                  </span>
                  <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">
                    Duração: {selectedTip.duration}
                  </span>
                </div>
                
                <button
                  onClick={() => setSelectedTip(null)}
                  className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Entendi!
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
} 