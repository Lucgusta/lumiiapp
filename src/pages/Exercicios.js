import React, { useState } from 'react';
import Header from '../components/Header';
import ExerciseCard from '../components/ExerciseCard';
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
      'Sente-se com as costas retas',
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
  React.useEffect(() => {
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
      <div className="min-h-screen bg-background flex flex-col">
        <Header title={selectedExercise.title} />
        <main className="flex-1 p-4">
          <div className="max-w-2xl mx-auto">
            <ExerciseTimer 
              exercise={selectedExercise} 
              onComplete={() => handleExerciseComplete(selectedExercise.id)}
            />
            <button 
              className="mt-4 w-full bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
              onClick={() => setSelectedExercise(null)}
            >
              Voltar aos Exercícios
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header title="Exercícios" />
      <main className="flex-1 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Exercícios para a Mente</h2>
            <p className="text-text-secondary">
              Escolha um exercício para começar sua jornada de bem-estar mental
            </p>
          </div>

          {/* Filtros */}
          <div className="bg-surface rounded-lg p-4 shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold text-text-primary mb-3">Filtros</h3>
            
            {/* Categorias */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-secondary mb-2">Categoria</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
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

            {/* Dificuldade */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Dificuldade</label>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">Todas as dificuldades</option>
                <option value="Fácil">Fácil</option>
                <option value="Médio">Médio</option>
                <option value="Difícil">Difícil</option>
              </select>
            </div>
          </div>
          
          {/* Lista de Exercícios */}
          <div className="grid gap-4">
            {filteredExercises.length === 0 ? (
              <div className="text-center py-8 text-text-secondary">
                <p>Nenhum exercício encontrado com esses filtros.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setDifficultyFilter('all');
                  }}
                  className="text-primary hover:underline mt-2"
                >
                  Limpar filtros
                </button>
              </div>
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
          </div>
        </div>
      </main>
    </div>
  );
} 