const mongoose = require('mongoose');

const weeklyInsightSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Usuário é obrigatório']
  },
  weekStart: {
    type: Date,
    required: [true, 'Data de início da semana é obrigatória']
  },
  weekEnd: {
    type: Date,
    required: [true, 'Data de fim da semana é obrigatória']
  },
  insights: [{
    type: {
      type: String,
      enum: ['positive', 'insight', 'recommendation', 'achievement', 'alert'],
      required: [true, 'Tipo do insight é obrigatório']
    },
    title: {
      type: String,
      required: [true, 'Título do insight é obrigatório'],
      trim: true,
      maxlength: [200, 'Título não pode ter mais de 200 caracteres']
    },
    description: {
      type: String,
      required: [true, 'Descrição do insight é obrigatória'],
      trim: true,
      maxlength: [1000, 'Descrição não pode ter mais de 1000 caracteres']
    },
    category: {
      type: String,
      enum: ['mood', 'exercise', 'wellness', 'social', 'productivity', 'general'],
      required: [true, 'Categoria do insight é obrigatória']
    },
    confidence: {
      type: Number,
      min: [0, 'Confiança deve ser entre 0 e 100'],
      max: [100, 'Confiança deve ser entre 0 e 100'],
      default: 75
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    actionable: {
      type: Boolean,
      default: true
    },
    actionItems: [{
      title: {
        type: String,
        required: true,
        trim: true
      },
      description: String,
      completed: {
        type: Boolean,
        default: false
      },
      dueDate: Date
    }],
    tags: [{
      type: String,
      trim: true
    }],
    isRead: {
      type: Boolean,
      default: false
    },
    isArchived: {
      type: Boolean,
      default: false
    }
  }],
  summary: {
    totalInsights: {
      type: Number,
      default: 0
    },
    insightsByType: {
      positive: { type: Number, default: 0 },
      insight: { type: Number, default: 0 },
      recommendation: { type: Number, default: 0 },
      achievement: { type: Number, default: 0 },
      alert: { type: Number, default: 0 }
    },
    averageConfidence: {
      type: Number,
      default: 0
    },
    actionableInsights: {
      type: Number,
      default: 0
    }
  },
  generatedAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices para performance
weeklyInsightSchema.index({ userId: 1, weekStart: -1 });
weeklyInsightSchema.index({ userId: 1, 'insights.type': 1 });
weeklyInsightSchema.index({ userId: 1, 'insights.category': 1 });
weeklyInsightSchema.index({ weekStart: -1 });

// Middleware para calcular resumo automaticamente
weeklyInsightSchema.pre('save', function(next) {
  if (this.insights && this.insights.length > 0) {
    this.summary.totalInsights = this.insights.length;
    
    // Contar insights por tipo
    this.summary.insightsByType = {
      positive: 0,
      insight: 0,
      recommendation: 0,
      achievement: 0,
      alert: 0
    };
    
    let totalConfidence = 0;
    let actionableCount = 0;
    
    this.insights.forEach(insight => {
      this.summary.insightsByType[insight.type]++;
      totalConfidence += insight.confidence;
      if (insight.actionable) actionableCount++;
    });
    
    this.summary.averageConfidence = Math.round(totalConfidence / this.insights.length);
    this.summary.actionableInsights = actionableCount;
  }
  
  next();
});

// Método para adicionar insight
weeklyInsightSchema.methods.addInsight = function(insight) {
  this.insights.push(insight);
  this.save();
  return this;
};

// Método para marcar insight como lido
weeklyInsightSchema.methods.markInsightAsRead = function(insightId) {
  const insight = this.insights.id(insightId);
  if (insight) {
    insight.isRead = true;
    this.save();
  }
  return this;
};

// Método para arquivar insight
weeklyInsightSchema.methods.archiveInsight = function(insightId) {
  const insight = this.insights.id(insightId);
  if (insight) {
    insight.isArchived = true;
    this.save();
  }
  return this;
};

// Método para completar ação
weeklyInsightSchema.methods.completeAction = function(insightId, actionId) {
  const insight = this.insights.id(insightId);
  if (insight) {
    const action = insight.actionItems.id(actionId);
    if (action) {
      action.completed = true;
      this.save();
    }
  }
  return this;
};

// Virtual para insights não lidos
weeklyInsightSchema.virtual('unreadInsights').get(function() {
  return this.insights.filter(insight => !insight.isRead && !insight.isArchived);
});

// Virtual para insights de alta prioridade
weeklyInsightSchema.virtual('highPriorityInsights').get(function() {
  return this.insights.filter(insight => insight.priority === 'high' && !insight.isArchived);
});

// Virtual para insights acionáveis
weeklyInsightSchema.virtual('actionableInsights').get(function() {
  return this.insights.filter(insight => insight.actionable && !insight.isArchived);
});

module.exports = mongoose.model('WeeklyInsight', weeklyInsightSchema);
