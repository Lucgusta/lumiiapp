import React, { useState } from 'react';
import Header from '../components/Header';
import SupportChat from '../components/SupportChat';

const CRISIS_RESOURCES = [
  {
    title: 'CVV - Centro de Valorização da Vida',
    description: 'Atendimento 24h, gratuito e confidencial',
    phone: '188',
    icon: '📞',
    color: 'bg-red-500',
    available: '24h'
  },
  {
    title: 'SAMU - Serviço de Atendimento Móvel',
    description: 'Emergências médicas e psicológicas',
    phone: '192',
    icon: '🚑',
    color: 'bg-orange-500',
    available: '24h'
  },
  {
    title: 'Polícia Militar',
    description: 'Emergências e situações de risco',
    phone: '190',
    icon: '👮',
    color: 'bg-blue-500',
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header title="Apoio" />
      <main className="flex-1 p-4">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Chat Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-text-primary">Chat com Lumii</h2>
            <SupportChat />
          </div>

          {/* Emergency Section */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-red-800">Precisa de Ajuda Urgente?</h3>
            <p className="text-red-700 mb-4">
              Se você está em crise ou pensando em se machucar, não hesite em buscar ajuda profissional.
            </p>
            <div className="grid gap-3">
              {CRISIS_RESOURCES.map((resource, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-red-200">
                  <div className={`w-10 h-10 ${resource.color} text-white rounded-full flex items-center justify-center`}>
                    <span className="text-lg">{resource.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-red-800">{resource.title}</h4>
                    <p className="text-sm text-red-600">{resource.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-red-600">{resource.phone}</div>
                    <div className="text-xs text-red-500">{resource.available}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wellness Strategies */}
          <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4 text-text-primary">Estratégias de Bem-estar</h3>
            
            {/* Category Filter */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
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

            <div className="space-y-6">
              {filteredStrategies.map((strategy, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{strategy.icon}</span>
                    <h4 className="font-semibold text-text-primary">{strategy.category}</h4>
                  </div>
                  
                  <div className="space-y-4">
                    {strategy.strategies.map((item, itemIdx) => (
                      <div key={itemIdx} className="bg-gray-50 rounded-lg p-4">
                        <h5 className="font-medium text-text-primary mb-2">{item.title}</h5>
                        <p className="text-sm text-text-secondary mb-3">{item.description}</p>
                        
                        <div className="mb-3">
                          <h6 className="text-sm font-medium text-text-primary mb-2">Passos:</h6>
                          <ol className="text-sm text-text-secondary space-y-1">
                            {item.steps.map((step, stepIdx) => (
                              <li key={stepIdx} className="flex items-start gap-2">
                                <span className="text-primary font-medium">{stepIdx + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                        
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-start gap-2">
                            <span className="text-blue-600">💡</span>
                            <p className="text-sm text-blue-800">{item.tip}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Tips */}
          <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4 text-text-primary">Dicas Diárias</h3>
            <div className="space-y-3">
              {displayedTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-yellow-500 mt-1">💡</span>
                  <p className="text-text-secondary">{tip}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowAllTips(!showAllTips)}
              className="mt-4 text-primary hover:underline text-sm"
            >
              {showAllTips ? 'Ver menos' : 'Ver todas as dicas'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
} 