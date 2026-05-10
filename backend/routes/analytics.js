const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

const getUserId = (req) => req.user.userId || req.user.id;

// Rota para receber eventos de analytics
router.post('/events', auth, async (req, res) => {
  try {
    const { events } = req.body;
    
    if (!Array.isArray(events)) {
      return res.status(400).json({ 
        error: 'Formato inválido', 
        message: 'O campo events deve ser um array' 
      });
    }

    // Processar cada evento
    const processedEvents = events.map(event => ({
      ...event,
      userId: getUserId(req),
      processedAt: new Date(),
      serverTimestamp: Date.now()
    }));

    // Aqui você pode salvar no banco de dados
    // Por enquanto, vamos apenas logar e retornar sucesso
    console.log('📊 Analytics Events recebidos:', {
      userId: getUserId(req),
      count: events.length,
      categories: [...new Set(events.map(e => e.category))]
    });

    // Log detalhado para desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      events.forEach(event => {
        console.log(`📊 Event: ${event.category} - ${event.action}`, {
          label: event.label,
          value: event.value,
          timestamp: new Date(event.timestamp).toISOString()
        });
      });
    }

    res.json({ 
      success: true, 
      message: `${events.length} eventos processados com sucesso`,
      processedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Erro ao processar eventos de analytics:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      message: 'Falha ao processar eventos de analytics'
    });
  }
});

// Rota para obter estatísticas do usuário
router.get('/stats', auth, async (req, res) => {
  try {
    // Aqui você implementaria a lógica para buscar estatísticas do banco
    // Por enquanto, retornamos dados mock
    const stats = {
      userId: getUserId(req),
      totalSessions: Math.floor(Math.random() * 20) + 5,
      totalEvents: Math.floor(Math.random() * 500) + 100,
      averageSessionDuration: 1800000, // 30 minutos em ms
      mostUsedFeatures: ['exercicios', 'diario', 'metas', 'recompensas'],
      lastActivity: new Date().toISOString(),
      preferences: {
        notifications: true,
        analytics: true,
        theme: 'light'
      }
    };

    res.json(stats);
  } catch (error) {
    console.error('❌ Erro ao buscar estatísticas:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      message: 'Falha ao buscar estatísticas do usuário'
    });
  }
});

// Rota para obter insights baseados em analytics
router.get('/insights', auth, async (req, res) => {
  try {
    const { period = 'week' } = req.query;
    
    // Insights baseados em padrões de uso
    const insights = [
      {
        type: 'usage_pattern',
        title: 'Padrão de Uso Detected',
        description: 'Você usa mais o app nas manhãs de segunda-feira',
        confidence: 0.85,
        actionable: true,
        action: 'Configurar lembretes para segunda-feira'
      },
      {
        type: 'feature_adoption',
        title: 'Funcionalidade Subutilizada',
        description: 'O sistema de metas tem baixo engajamento',
        confidence: 0.72,
        actionable: true,
        action: 'Explorar tutoriais de metas'
      },
      {
        type: 'engagement',
        title: 'Engajamento Crescente',
        description: 'Seu tempo de sessão aumentou 15% esta semana',
        confidence: 0.91,
        actionable: false,
        action: null
      }
    ];

    res.json({
      userId: getUserId(req),
      period,
      insights,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Erro ao gerar insights:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      message: 'Falha ao gerar insights'
    });
  }
});

// Rota para configurar preferências de analytics
router.post('/preferences', auth, async (req, res) => {
  try {
    const { enabled, categories, retention } = req.body;
    
    // Aqui você salvaria as preferências no banco
    console.log('⚙️ Preferências de analytics atualizadas:', {
      userId: getUserId(req),
      enabled,
      categories,
      retention
    });

    res.json({
      success: true,
      message: 'Preferências atualizadas com sucesso',
      preferences: { enabled, categories, retention }
    });
  } catch (error) {
    console.error('❌ Erro ao atualizar preferências:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      message: 'Falha ao atualizar preferências'
    });
  }
});

// Rota para exportar dados de analytics
router.get('/export', auth, async (req, res) => {
  try {
    const { format = 'json', startDate, endDate } = req.query;
    
    // Aqui você implementaria a exportação real dos dados
    const exportData = {
      userId: getUserId(req),
      format,
      startDate: startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: endDate || new Date().toISOString(),
      data: [] // Dados reais viriam aqui
    };

    if (format === 'csv') {
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="lumii-analytics-${Date.now()}.csv"`);
      res.send('category,action,label,value,timestamp\n'); // CSV header
    } else {
      res.json(exportData);
    }
  } catch (error) {
    console.error('❌ Erro ao exportar dados:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      message: 'Falha ao exportar dados'
    });
  }
});

// Feed de Atividades do Usuário
router.get('/activity-feed', auth, async (req, res) => {
  try {
    // Buscar entradas de humor do usuário
    const MoodEntry = require('../models/MoodEntry');
    const moodEntries = await MoodEntry.find({ user: req.user.userId })
      .sort({ createdAt: -1 })
      .lean();

    // Mock de exercícios concluídos (em produção, buscar do banco)
    // Exemplo: [{ name, completedAt, duration, ... }]
    const completedExercises = [];
    // TODO: Integrar com dados reais de exercícios concluídos

    // Unificar e mapear para o formato do feed
    const moodFeed = moodEntries.map(entry => ({
      type: 'mood',
      date: entry.createdAt,
      title: `Humor: ${entry.moodDescription || entry.mood}`,
      description: entry.notes || '',
      icon: entry.moodEmoji || '🙂',
      data: entry
    }));

    const exerciseFeed = completedExercises.map(ex => ({
      type: 'exercise',
      date: ex.completedAt,
      title: `Exercício: ${ex.name}`,
      description: ex.notes || '',
      icon: '💪',
      data: ex
    }));

    // Juntar e ordenar por data
    const feed = [...moodFeed, ...exerciseFeed].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({ feed });
  } catch (error) {
    console.error('Erro ao gerar feed de atividades:', error);
    res.status(500).json({ error: 'Erro ao gerar feed de atividades' });
  }
});

// Rota de health check para analytics
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Analytics API',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

module.exports = router;
