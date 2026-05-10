const express = require('express');
const mongoose = require('mongoose');
const MoodEntry = require('../models/MoodEntry');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/mood/entry
// @desc    Criar nova entrada de humor
// @access  Private
router.post('/entry', auth, async (req, res) => {
  try {
    const {
      mood,
      activities,
      notes,
      tags,
      location,
      weather,
      sleepQuality,
      energyLevel,
      stressLevel,
      isPublic,
      moodFactors
    } = req.body;

    // Validações
    if (!mood || mood < 1 || mood > 5) {
      return res.status(400).json({
        error: 'Humor deve ser um número entre 1 e 5'
      });
    }

    // Criar entrada
    const moodEntry = new MoodEntry({
      user: req.user.userId,
      mood,
      activities,
      notes,
      tags,
      location,
      weather,
      sleepQuality,
      energyLevel,
      stressLevel,
      isPublic,
      moodFactors
    });

    await moodEntry.save();

    // Atualizar estatísticas do usuário
    const user = await User.findById(req.user.userId);
    await user.updateStats(moodEntry);

    // Buscar entrada com dados populados
    const populatedEntry = await MoodEntry.findById(moodEntry._id)
      .populate('user', 'name avatar');

    res.status(201).json({
      message: 'Entrada de humor criada com sucesso!',
      entry: populatedEntry
    });

  } catch (error) {
    console.error('Erro ao criar entrada de humor:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/mood/entries
// @desc    Obter entradas de humor do usuário
// @access  Private
router.get('/entries', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, mood, startDate, endDate } = req.query;

    const query = { user: req.user.userId };

    // Filtros
    if (mood) {
      query.mood = parseInt(mood);
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        query.createdAt.$lte = new Date(endDate);
      }
    }

    const entries = await MoodEntry.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'name avatar')
      .exec();

    const total = await MoodEntry.countDocuments(query);

    res.json({
      entries,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });

  } catch (error) {
    console.error('Erro ao obter entradas:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/mood/entry/:id
// @desc    Obter entrada específica
// @access  Private
router.get('/entry/:id', auth, async (req, res) => {
  try {
    const entry = await MoodEntry.findOne({
      _id: req.params.id,
      user: req.user.userId
    }).populate('user', 'name avatar');

    if (!entry) {
      return res.status(404).json({
        error: 'Entrada não encontrada'
      });
    }

    res.json({
      entry
    });

  } catch (error) {
    console.error('Erro ao obter entrada:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   PUT /api/mood/entry/:id
// @desc    Atualizar entrada de humor
// @access  Private
router.put('/entry/:id', auth, async (req, res) => {
  try {
    const {
      mood,
      activities,
      notes,
      tags,
      location,
      weather,
      sleepQuality,
      energyLevel,
      stressLevel,
      isPublic,
      moodFactors
    } = req.body;

    const entry = await MoodEntry.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId
      },
      {
        mood,
        activities,
        notes,
        tags,
        location,
        weather,
        sleepQuality,
        energyLevel,
        stressLevel,
        isPublic,
        moodFactors
      },
      { new: true, runValidators: true }
    ).populate('user', 'name avatar');

    if (!entry) {
      return res.status(404).json({
        error: 'Entrada não encontrada'
      });
    }

    res.json({
      message: 'Entrada atualizada com sucesso!',
      entry
    });

  } catch (error) {
    console.error('Erro ao atualizar entrada:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   DELETE /api/mood/entry/:id
// @desc    Deletar entrada de humor
// @access  Private
router.delete('/entry/:id', auth, async (req, res) => {
  try {
    const entry = await MoodEntry.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!entry) {
      return res.status(404).json({
        error: 'Entrada não encontrada'
      });
    }

    res.json({
      message: 'Entrada deletada com sucesso!'
    });

  } catch (error) {
    console.error('Erro ao deletar entrada:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/mood/stats
// @desc    Obter estatísticas de humor
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const { period = '30' } = req.query; // dias

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    const stats = await MoodEntry.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.userId),
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: null,
          totalEntries: { $sum: 1 },
          averageMood: { $avg: '$mood' },
          minMood: { $min: '$mood' },
          maxMood: { $max: '$mood' },
          moodDistribution: {
            $push: '$mood'
          }
        }
      }
    ]);

    // Obter sequência atual
    const currentStreak = await MoodEntry.getCurrentStreak(req.user.userId);

    // Obter distribuição por dia da semana
    const weeklyDistribution = await MoodEntry.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.userId),
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: { $dayOfWeek: '$createdAt' },
          count: { $sum: 1 },
          avgMood: { $avg: '$mood' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const result = {
      period: parseInt(period),
      totalEntries: stats.length > 0 ? stats[0].totalEntries : 0,
      averageMood: stats.length > 0 ? Math.round(stats[0].averageMood * 10) / 10 : 0,
      minMood: stats.length > 0 ? stats[0].minMood : 0,
      maxMood: stats.length > 0 ? stats[0].maxMood : 0,
      currentStreak,
      weeklyDistribution
    };

    res.json(result);

  } catch (error) {
    console.error('Erro ao obter estatísticas:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/mood/public
// @desc    Obter entradas públicas (para comunidade)
// @access  Public
router.get('/public', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const entries = await MoodEntry.find({ isPublic: true })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'name avatar')
      .select('-notes -location -weather -sleepQuality -energyLevel -stressLevel -moodFactors')
      .exec();

    const total = await MoodEntry.countDocuments({ isPublic: true });

    res.json({
      entries,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });

  } catch (error) {
    console.error('Erro ao obter entradas públicas:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
