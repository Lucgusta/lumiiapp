const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  mood: {
    type: Number,
    required: [true, 'Humor é obrigatório'],
    min: [1, 'Humor deve ser pelo menos 1'],
    max: [5, 'Humor deve ser no máximo 5']
  },
  activities: [{
    type: String,
    enum: [
      'exercicio', 'meditacao', 'trabalho', 'estudo', 'social', 
      'familia', 'hobby', 'descanso', 'alimentacao', 'sono'
    ]
  }],
  notes: {
    type: String,
    maxlength: [500, 'Notas não podem ter mais de 500 caracteres'],
    trim: true
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, 'Tag não pode ter mais de 20 caracteres']
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: false
    }
  },
  weather: {
    condition: String,
    temperature: Number,
    humidity: Number
  },
  sleepQuality: {
    type: Number,
    min: 1,
    max: 5
  },
  energyLevel: {
    type: Number,
    min: 1,
    max: 5
  },
  stressLevel: {
    type: Number,
    min: 1,
    max: 5
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  moodFactors: {
    work: { type: Number, min: 1, max: 5 },
    relationships: { type: Number, min: 1, max: 5 },
    health: { type: Number, min: 1, max: 5 },
    finances: { type: Number, min: 1, max: 5 },
    personal: { type: Number, min: 1, max: 5 }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices para performance
moodEntrySchema.index({ user: 1, createdAt: -1 });
moodEntrySchema.index({ mood: 1 });
moodEntrySchema.index({ 'location.coordinates': '2dsphere' });
moodEntrySchema.index({ tags: 1 });

// Virtual para data formatada
moodEntrySchema.virtual('dateFormatted').get(function() {
  return this.createdAt.toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

// Virtual para hora formatada
moodEntrySchema.virtual('timeFormatted').get(function() {
  return this.createdAt.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Virtual para emoji do humor
moodEntrySchema.virtual('moodEmoji').get(function() {
  const emojis = ['😔', '😕', '😐', '🙂', '😊'];
  return emojis[this.mood - 1] || '😐';
});

// Virtual para descrição do humor
moodEntrySchema.virtual('moodDescription').get(function() {
  const descriptions = [
    'Muito triste',
    'Triste',
    'Neutro',
    'Feliz',
    'Muito feliz'
  ];
  return descriptions[this.mood - 1] || 'Neutro';
});

// Método estático para obter estatísticas do usuário
moodEntrySchema.statics.getUserStats = async function(userId) {
  const stats = await this.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId) } },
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

  if (stats.length === 0) {
    return {
      totalEntries: 0,
      averageMood: 0,
      minMood: 0,
      maxMood: 0,
      moodDistribution: []
    };
  }

  return stats[0];
};

// Método estático para obter sequência atual
moodEntrySchema.statics.getCurrentStreak = async function(userId) {
  const entries = await this.find({ user: userId })
    .sort({ createdAt: -1 })
    .select('createdAt')
    .lean();

  if (entries.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < entries.length; i++) {
    const entryDate = new Date(entries[i].createdAt);
    entryDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor((today - entryDate) / (1000 * 60 * 60 * 24));

    if (diffDays === streak) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

module.exports = mongoose.model('MoodEntry', moodEntrySchema);
