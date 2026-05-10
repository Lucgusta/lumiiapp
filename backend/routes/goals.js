const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Goal = require('../models/Goal');
const { auth } = require('../middleware/auth');
const { validateGoal } = require('../middleware/validation');

const getUserId = (req) => req.user.userId || req.user.id;
const getUserObjectId = (req) => new mongoose.Types.ObjectId(getUserId(req));

// @route   GET /api/goals
// @desc    Obter todas as metas do usuário
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const userId = getUserId(req);
    const goals = await Goal.find({ userId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');

    res.json({
      success: true,
      count: goals.length,
      data: goals
    });
  } catch (error) {
    console.error('Erro ao buscar metas:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   GET /api/goals/stats/overview
// @desc    Obter estatísticas gerais das metas
// @access  Private
router.get('/stats/overview', auth, async (req, res) => {
  try {
    const userId = getUserObjectId(req);
    const stats = await Goal.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalGoals: { $sum: 1 },
          completedGoals: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          inProgressGoals: {
            $sum: { $cond: [{ $eq: ['$status', 'in_progress'] }, 1, 0] }
          },
          notStartedGoals: {
            $sum: { $cond: [{ $eq: ['$status', 'not_started'] }, 1, 0] }
          },
          pausedGoals: {
            $sum: { $cond: [{ $eq: ['$status', 'paused'] }, 1, 0] }
          },
          averageProgress: { $avg: '$progress' },
          overdueGoals: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $lt: ['$targetDate', new Date()] },
                    { $ne: ['$status', 'completed'] }
                  ]
                },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    const goalsByType = await Goal.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          averageProgress: { $avg: '$progress' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        overview: stats[0] || {
          totalGoals: 0,
          completedGoals: 0,
          inProgressGoals: 0,
          notStartedGoals: 0,
          pausedGoals: 0,
          averageProgress: 0,
          overdueGoals: 0
        },
        byType: goalsByType
      }
    });
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   GET /api/goals/upcoming
// @desc    Obter metas próximas do prazo
// @access  Private
router.get('/upcoming', auth, async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const daysNumber = parseInt(days);

    if (isNaN(daysNumber) || daysNumber < 1) {
      return res.status(400).json({
        success: false,
        message: 'Dias deve ser um número válido maior que 0'
      });
    }

    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysNumber);

    const upcomingGoals = await Goal.find({
      userId: getUserId(req),
      targetDate: { $lte: targetDate },
      status: { $ne: 'completed' }
    })
      .sort({ targetDate: 1 })
      .limit(10);

    res.json({
      success: true,
      count: upcomingGoals.length,
      data: upcomingGoals
    });
  } catch (error) {
    console.error('Erro ao buscar metas próximas:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   GET /api/goals/:id
// @desc    Obter meta específica
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: getUserId(req)
    }).populate('userId', 'name email');

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Meta não encontrada'
      });
    }

    res.json({
      success: true,
      data: goal
    });
  } catch (error) {
    console.error('Erro ao buscar meta:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   POST /api/goals
// @desc    Criar nova meta
// @access  Private
router.post('/', [auth, validateGoal], async (req, res) => {
  try {
    const goalData = {
      ...req.body,
      userId: getUserId(req)
    };

    const goal = new Goal(goalData);
    await goal.save();

    res.status(201).json({
      success: true,
      message: 'Meta criada com sucesso',
      data: goal
    });
  } catch (error) {
    console.error('Erro ao criar meta:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   PUT /api/goals/:id
// @desc    Atualizar meta
// @access  Private
router.put('/:id', [auth, validateGoal], async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: getUserId(req)
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Meta não encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Meta atualizada com sucesso',
      data: goal
    });
  } catch (error) {
    console.error('Erro ao atualizar meta:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   DELETE /api/goals/:id
// @desc    Deletar meta
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      userId: getUserId(req)
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Meta não encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Meta deletada com sucesso'
    });
  } catch (error) {
    console.error('Erro ao deletar meta:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   PATCH /api/goals/:id/progress
// @desc    Atualizar progresso da meta
// @access  Private
router.patch('/:id/progress', auth, async (req, res) => {
  try {
    const { currentValue } = req.body;

    if (typeof currentValue !== 'number' || currentValue < 0) {
      return res.status(400).json({
        success: false,
        message: 'Valor atual deve ser um número não negativo'
      });
    }

    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: getUserId(req)
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Meta não encontrada'
      });
    }

    goal.currentValue = currentValue;
    await goal.save();

    res.json({
      success: true,
      message: 'Progresso atualizado com sucesso',
      data: goal
    });
  } catch (error) {
    console.error('Erro ao atualizar progresso:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// @route   PATCH /api/goals/:id/status
// @desc    Atualizar status da meta
// @access  Private
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ['not_started', 'in_progress', 'completed', 'paused'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status inválido'
      });
    }

    const goal = await Goal.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: getUserId(req)
      },
      { status },
      {
        new: true,
        runValidators: true
      }
    );

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Meta não encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Status atualizado com sucesso',
      data: goal
    });
  } catch (error) {
    console.error('Erro ao atualizar status:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

module.exports = router;
