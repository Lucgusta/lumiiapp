const mongoose = require('mongoose');

const rewardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Usuário é obrigatório']
  },
  level: {
    type: Number,
    default: 1,
    min: [1, 'Nível deve ser maior que 0']
  },
  experience: {
    type: Number,
    default: 0,
    min: [0, 'Experiência não pode ser negativa']
  },
  experienceToNextLevel: {
    type: Number,
    default: 100
  },
  totalExperience: {
    type: Number,
    default: 0
  },
  points: {
    type: Number,
    default: 0,
    min: [0, 'Pontos não podem ser negativos']
  },
  totalPointsEarned: {
    type: Number,
    default: 0
  },
  achievements: [{
    id: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    icon: String,
    category: {
      type: String,
      enum: ['mood', 'exercise', 'wellness', 'social', 'streak', 'milestone'],
      required: true
    },
    unlockedAt: {
      type: Date,
      default: Date.now
    },
    rarity: {
      type: String,
      enum: ['common', 'rare', 'epic', 'legendary'],
      default: 'common'
    },
    pointsReward: {
      type: Number,
      default: 0
    }
  }],
  rewards: [{
    id: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    type: {
      type: String,
      enum: ['badge', 'title', 'theme', 'feature', 'bonus'],
      required: true
    },
    category: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'special', 'milestone'],
      required: true
    },
    unlockedAt: {
      type: Date,
      default: Date.now
    },
    isActive: {
      type: Boolean,
      default: true
    },
    expiresAt: Date,
    requirements: {
      level: Number,
      points: Number,
      achievements: [String]
    }
  }],
  stats: {
    totalAchievements: {
      type: Number,
      default: 0
    },
    totalRewards: {
      type: Number,
      default: 0
    },
    currentStreak: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },
    lastActivity: {
      type: Date,
      default: Date.now
    }
  },
  preferences: {
    showNotifications: {
      type: Boolean,
      default: true
    },
    autoClaimRewards: {
      type: Boolean,
      default: false
    },
    publicProfile: {
      type: Boolean,
      default: false
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices para performance
rewardSchema.index({ userId: 1 });
rewardSchema.index({ level: -1 });
rewardSchema.index({ 'achievements.category': 1 });
rewardSchema.index({ 'rewards.type': 1 });

// Middleware para calcular experiência para próximo nível
rewardSchema.pre('save', function(next) {
  // Calcular experiência necessária para próximo nível (progressão exponencial)
  this.experienceToNextLevel = Math.floor(100 * Math.pow(1.5, this.level - 1));
  
  // Atualizar estatísticas
  this.stats.totalAchievements = this.achievements.length;
  this.stats.totalRewards = this.rewards.length;
  
  next();
});

// Método para adicionar experiência
rewardSchema.methods.addExperience = function(amount, source = 'activity') {
  this.experience += amount;
  this.totalExperience += amount;
  
  // Verificar se subiu de nível
  while (this.experience >= this.experienceToNextLevel) {
    this.experience -= this.experienceToNextLevel;
    this.level += 1;
    
    // Adicionar pontos bônus por subir de nível
    const levelBonus = this.level * 10;
    this.points += levelBonus;
    this.totalPointsEarned += levelBonus;
  }
  
  this.save();
  return this;
};

// Método para adicionar pontos
rewardSchema.methods.addPoints = function(amount, source = 'activity') {
  this.points += amount;
  this.totalPointsEarned += amount;
  this.save();
  return this;
};

// Método para desbloquear conquista
rewardSchema.methods.unlockAchievement = function(achievement) {
  // Verificar se já não foi desbloqueada
  const existingAchievement = this.achievements.find(a => a.id === achievement.id);
  if (!existingAchievement) {
    this.achievements.push(achievement);
    
    // Adicionar pontos da conquista
    if (achievement.pointsReward > 0) {
      this.addPoints(achievement.pointsReward, 'achievement');
    }
    
    this.save();
  }
  return this;
};

// Método para desbloquear recompensa
rewardSchema.methods.unlockReward = function(reward) {
  // Verificar se já não foi desbloqueada
  const existingReward = this.rewards.find(r => r.id === reward.id);
  if (!existingReward) {
    this.rewards.push(reward);
    this.save();
  }
  return this;
};

// Método para verificar se pode desbloquear recompensa
rewardSchema.methods.canUnlockReward = function(reward) {
  if (reward.requirements) {
    if (reward.requirements.level && this.level < reward.requirements.level) {
      return false;
    }
    if (reward.requirements.points && this.points < reward.requirements.points) {
      return false;
    }
    if (reward.requirements.achievements) {
      const userAchievementIds = this.achievements.map(a => a.id);
      return reward.requirements.achievements.every(id => userAchievementIds.includes(id));
    }
  }
  return true;
};

// Método para atualizar streak
rewardSchema.methods.updateStreak = function() {
  const now = new Date();
  const lastActivity = new Date(this.stats.lastActivity);
  const daysDiff = Math.floor((now - lastActivity) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 1) {
    // Atividade consecutiva
    this.stats.currentStreak += 1;
    if (this.stats.currentStreak > this.stats.longestStreak) {
      this.stats.longestStreak = this.stats.currentStreak;
    }
  } else if (daysDiff > 1) {
    // Quebrou o streak
    this.stats.currentStreak = 1;
  }
  
  this.stats.lastActivity = now;
  this.save();
  return this;
};

// Virtual para progresso do nível atual
rewardSchema.virtual('levelProgress').get(function() {
  return Math.round((this.experience / this.experienceToNextLevel) * 100);
});

// Virtual para título baseado no nível
rewardSchema.virtual('title').get(function() {
  if (this.level >= 50) return 'Lenda Lumii';
  if (this.level >= 40) return 'Mestre Lumii';
  if (this.level >= 30) return 'Especialista Lumii';
  if (this.level >= 20) return 'Veterano Lumii';
  if (this.level >= 10) return 'Adepto Lumii';
  if (this.level >= 5) return 'Iniciante Lumii';
  return 'Novato Lumii';
});

// Virtual para recompensas disponíveis
rewardSchema.virtual('availableRewards').get(function() {
  return this.rewards.filter(reward => 
    reward.isActive && 
    (!reward.expiresAt || reward.expiresAt > new Date()) &&
    this.canUnlockReward(reward)
  );
});

module.exports = mongoose.model('Reward', rewardSchema);
