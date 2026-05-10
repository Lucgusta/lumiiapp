const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Dados mockados de exercícios (em produção, seria um modelo no MongoDB)
const exercises = [
  {
    id: 1,
    name: 'Respiração Profunda',
    category: 'meditacao',
    duration: 5,
    difficulty: 'facil',
    description: 'Técnica de respiração para relaxamento e foco',
    instructions: [
      'Sente-se em uma posição confortável',
      'Feche os olhos e relaxe os ombros',
      'Inspire profundamente pelo nariz por 4 segundos',
      'Segure a respiração por 4 segundos',
      'Expire lentamente pela boca por 6 segundos',
      'Repita o ciclo por 5 minutos'
    ],
    benefits: ['Reduz estresse', 'Melhora foco', 'Acalma a mente'],
    tags: ['respiração', 'relaxamento', 'meditação']
  },
  {
    id: 2,
    name: 'Meditação Guiada',
    category: 'meditacao',
    duration: 10,
    difficulty: 'facil',
    description: 'Meditação guiada para iniciantes',
    instructions: [
      'Encontre um local tranquilo',
      'Sente-se confortavelmente',
      'Feche os olhos e respire naturalmente',
      'Concentre-se na sua respiração',
      'Quando sua mente divagar, gentilmente traga de volta ao foco',
      'Continue por 10 minutos'
    ],
    benefits: ['Reduz ansiedade', 'Melhora concentração', 'Promove bem-estar'],
    tags: ['meditação', 'mindfulness', 'bem-estar']
  },
  {
    id: 3,
    name: 'Exercício de Gratidão',
    category: 'mental',
    duration: 3,
    difficulty: 'facil',
    description: 'Prática de gratidão para melhorar o humor',
    instructions: [
      'Pegue um papel e caneta',
      'Escreva 3 coisas pelas quais você é grato hoje',
      'Reflita sobre cada uma delas',
      'Sinta a gratidão em seu coração',
      'Repita diariamente'
    ],
    benefits: ['Melhora humor', 'Reduz estresse', 'Aumenta felicidade'],
    tags: ['gratidão', 'positividade', 'bem-estar']
  },
  {
    id: 4,
    name: 'Alongamento Corporal',
    category: 'fisico',
    duration: 8,
    difficulty: 'medio',
    description: 'Sequência de alongamentos para relaxar o corpo',
    instructions: [
      'Comece em pé, com os pés afastados na largura dos ombros',
      'Levante os braços acima da cabeça e estique',
      'Dobre o tronco para a frente, tentando tocar os pés',
      'Volte à posição inicial e repita 3 vezes',
      'Faça rotações suaves do pescoço',
      'Termine com respirações profundas'
    ],
    benefits: ['Relaxa músculos', 'Melhora flexibilidade', 'Reduz tensão'],
    tags: ['alongamento', 'flexibilidade', 'relaxamento']
  },
  {
    id: 5,
    name: 'Visualização Positiva',
    category: 'mental',
    duration: 7,
    difficulty: 'medio',
    description: 'Técnica de visualização para criar estados positivos',
    instructions: [
      'Sente-se confortavelmente e feche os olhos',
      'Imagine um lugar que te faz feliz',
      'Visualize todos os detalhes: cores, sons, cheiros',
      'Sinta as emoções positivas',
      'Permaneça neste estado por alguns minutos',
      'Agradeça pela experiência'
    ],
    benefits: ['Reduz ansiedade', 'Aumenta positividade', 'Melhora humor'],
    tags: ['visualização', 'positividade', 'imaginação']
  },
  {
    id: 6,
    name: 'Exercício de Autocompaixão',
    category: 'mental',
    duration: 6,
    difficulty: 'medio',
    description: 'Prática de autocompaixão e autocuidado',
    instructions: [
      'Sente-se em uma posição confortável',
      'Coloque as mãos sobre o coração',
      'Pense em uma situação difícil que você está enfrentando',
      'Diga a si mesmo: "Estou passando por um momento difícil"',
      'Adicione: "É normal sentir isso"',
      'Termine com: "Que eu seja gentil comigo mesmo"'
    ],
    benefits: ['Reduz autocrítica', 'Aumenta autocompaixão', 'Melhora autoestima'],
    tags: ['autocompaixão', 'autocuidado', 'bem-estar']
  },
  {
    id: 7,
    name: 'Caminhada Consciente',
    category: 'fisico',
    duration: 15,
    difficulty: 'facil',
    description: 'Caminhada com atenção plena ao momento presente',
    instructions: [
      'Encontre um local seguro para caminhar',
      'Caminhe em um ritmo confortável',
      'Preste atenção aos seus passos',
      'Observe as sensações nos seus pés',
      'Perceba o ambiente ao seu redor',
      'Mantenha o foco no presente'
    ],
    benefits: ['Reduz estresse', 'Melhora concentração', 'Aumenta consciência'],
    tags: ['caminhada', 'mindfulness', 'consciência']
  },
  {
    id: 8,
    name: 'Exercício de Escrita Terapêutica',
    category: 'mental',
    duration: 12,
    difficulty: 'medio',
    description: 'Escrita livre para processar emoções',
    instructions: [
      'Pegue um papel e caneta',
      'Escreva sobre como você está se sentindo',
      'Não se preocupe com gramática ou formatação',
      'Deixe as palavras fluírem naturalmente',
      'Escreva por 12 minutos sem parar',
      'Reflita sobre o que escreveu'
    ],
    benefits: ['Processa emoções', 'Reduz estresse', 'Aumenta autoconhecimento'],
    tags: ['escrita', 'terapia', 'autoconhecimento']
  }
];

// @route   GET /api/exercises
// @desc    Obter todos os exercícios
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { category, difficulty, duration } = req.query;

    let filteredExercises = [...exercises];

    // Filtros
    if (category) {
      filteredExercises = filteredExercises.filter(ex => ex.category === category);
    }

    if (difficulty) {
      filteredExercises = filteredExercises.filter(ex => ex.difficulty === difficulty);
    }

    if (duration) {
      const maxDuration = parseInt(duration);
      filteredExercises = filteredExercises.filter(ex => ex.duration <= maxDuration);
    }

    res.json({
      exercises: filteredExercises,
      total: filteredExercises.length
    });

  } catch (error) {
    console.error('Erro ao obter exercícios:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/exercises/categories
// @desc    Obter categorias de exercícios
// @access  Private
router.get('/categories', auth, async (req, res) => {
  try {
    const categories = [
      {
        id: 'meditacao',
        name: 'Meditação',
        description: 'Exercícios de mindfulness e meditação',
        icon: '🧘‍♀️',
        count: exercises.filter(ex => ex.category === 'meditacao').length
      },
      {
        id: 'mental',
        name: 'Mental',
        description: 'Exercícios para saúde mental e emocional',
        icon: '🧠',
        count: exercises.filter(ex => ex.category === 'mental').length
      },
      {
        id: 'fisico',
        name: 'Físico',
        description: 'Exercícios físicos para bem-estar',
        icon: '💪',
        count: exercises.filter(ex => ex.category === 'fisico').length
      }
    ];

    res.json({
      categories
    });

  } catch (error) {
    console.error('Erro ao obter categorias:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/exercises/random
// @desc    Obter exercício aleatório
// @access  Private
router.get('/random', auth, async (req, res) => {
  try {
    const { category, difficulty, maxDuration } = req.query;

    let filteredExercises = [...exercises];

    // Aplicar filtros
    if (category) {
      filteredExercises = filteredExercises.filter(ex => ex.category === category);
    }

    if (difficulty) {
      filteredExercises = filteredExercises.filter(ex => ex.difficulty === difficulty);
    }

    if (maxDuration) {
      const duration = parseInt(maxDuration);
      filteredExercises = filteredExercises.filter(ex => ex.duration <= duration);
    }

    if (filteredExercises.length === 0) {
      return res.status(404).json({
        error: 'Nenhum exercício encontrado com os filtros aplicados'
      });
    }

    // Selecionar exercício aleatório
    const randomIndex = Math.floor(Math.random() * filteredExercises.length);
    const randomExercise = filteredExercises[randomIndex];

    res.json({
      exercise: randomExercise
    });

  } catch (error) {
    console.error('Erro ao obter exercício aleatório:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/exercises/:id
// @desc    Obter exercício específico
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const exercise = exercises.find(ex => ex.id === parseInt(req.params.id));

    if (!exercise) {
      return res.status(404).json({
        error: 'Exercício não encontrado'
      });
    }

    res.json({
      exercise
    });

  } catch (error) {
    console.error('Erro ao obter exercício:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   POST /api/exercises/complete
// @desc    Marcar exercício como concluído
// @access  Private
router.post('/complete', auth, async (req, res) => {
  try {
    const { exerciseId, duration, rating, notes } = req.body;

    // Em uma implementação completa, você salvaria isso no MongoDB
    // Por enquanto, apenas retornamos sucesso

    res.json({
      message: 'Exercício marcado como concluído!',
      data: {
        exerciseId,
        duration,
        rating,
        notes,
        completedAt: new Date()
      }
    });

  } catch (error) {
    console.error('Erro ao marcar exercício como concluído:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
