const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Usuário é obrigatório']
  },
  title: {
    type: String,
    required: [true, 'Título da meta é obrigatório'],
    trim: true,
    maxlength: [100, 'Título não pode ter mais de 100 caracteres']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Descrição não pode ter mais de 500 caracteres']
  },
  type: {
    type: String,
    enum: ['mood', 'exercise', 'wellness', 'social', 'learning', 'personal'],
    required: [true, 'Tipo da meta é obrigatório']
  },
  category: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    default: 'weekly'
  },
  targetValue: {
    type: Number,
    required: [true, 'Valor alvo é obrigatório'],
    min: [1, 'Valor alvo deve ser maior que 0']
  },
  currentValue: {
    type: Number,
    default: 0,
    min: [0, 'Valor atual não pode ser negativo']
  },
  unit: {
    type: String,
    default: 'vezes',
    trim: true
  },
  status: {
    type: String,
    enum: ['not_started', 'in_progress', 'completed', 'paused'],
    default: 'not_started'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  targetDate: {
    type: Date,
    required: [true, 'Data alvo é obrigatória']
  },
  completedDate: {
    type: Date
  },
  progress: {
    type: Number,
    default: 0,
    min: [0, 'Progresso não pode ser negativo'],
    max: [100, 'Progresso não pode ser maior que 100%']
  },
  milestones: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    targetValue: {
      type: Number,
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    },
    completedDate: Date
  }],
  tags: [{
    type: String,
    trim: true
  }],
  isPublic: {
    type: Boolean,
    default: false
  },
  reminderSettings: {
    enabled: { type: Boolean, default: true },
    frequency: { type: String, enum: ['daily', 'weekly', 'monthly'], default: 'daily' },
    time: { type: String, default: '09:00' }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices para performance
goalSchema.index({ userId: 1, status: 1 });
goalSchema.index({ userId: 1, type: 1 });
goalSchema.index({ userId: 1, targetDate: 1 });
goalSchema.index({ status: 1, targetDate: 1 });

// Middleware para calcular progresso automaticamente
goalSchema.pre('save', function(next) {
  if (this.targetValue > 0) {
    this.progress = Math.round((this.currentValue / this.targetValue) * 100);
  }
  
  // Atualizar status baseado no progresso
  if (this.progress >= 100) {
    this.status = 'completed';
    if (!this.completedDate) {
      this.completedDate = new Date();
    }
  } else if (this.progress > 0) {
    this.status = 'in_progress';
  }
  
  next();
});

// Método para atualizar progresso
goalSchema.methods.updateProgress = function(newValue) {
  this.currentValue = Math.max(0, newValue);
  this.save();
  return this;
};

// Método para adicionar milestone
goalSchema.methods.addMilestone = function(milestone) {
  this.milestones.push(milestone);
  this.save();
  return this;
};

// Método para completar milestone
goalSchema.methods.completeMilestone = function(milestoneId) {
  const milestone = this.milestones.id(milestoneId);
  if (milestone) {
    milestone.completed = true;
    milestone.completedDate = new Date();
    this.save();
  }
  return this;
};

// Virtual para verificar se está atrasado
goalSchema.virtual('isOverdue').get(function() {
  return this.targetDate < new Date() && this.status !== 'completed';
});

// Virtual para dias restantes
goalSchema.virtual('daysRemaining').get(function() {
  const now = new Date();
  const diffTime = this.targetDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
});

module.exports = mongoose.model('Goal', goalSchema);
