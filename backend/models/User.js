const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
    maxlength: [50, 'Nome não pode ter mais de 50 caracteres']
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  password: {
    type: String,
    required: [true, 'Senha é obrigatória'],
    minlength: [6, 'Senha deve ter pelo menos 6 caracteres'],
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    default: 'user'
  },
  avatar: {
    type: String,
    default: 'https://via.placeholder.com/150/6366f1/ffffff?text=L'
  },
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark', 'auto'],
      default: 'auto'
    },
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      reminders: { type: Boolean, default: true }
    },
    privacy: {
      profilePublic: { type: Boolean, default: false },
      shareProgress: { type: Boolean, default: false }
    }
  },
  stats: {
    totalEntries: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    averageMood: { type: Number, default: 0 },
    totalExercises: { type: Number, default: 0 },
    lastActive: { type: Date, default: Date.now }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  emailVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índices para performance
userSchema.index({ email: 1 });
userSchema.index({ 'stats.lastActive': -1 });
userSchema.index({ role: 1 });

// Hash da senha antes de salvar
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Método para comparar senhas
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Método para atualizar estatísticas
userSchema.methods.updateStats = function(moodEntry) {
  this.stats.totalEntries += 1;
  this.stats.lastActive = new Date();
  
  // Calcular média do humor
  if (this.stats.totalEntries === 1) {
    this.stats.averageMood = moodEntry.mood;
  } else {
    const totalMood = this.stats.averageMood * (this.stats.totalEntries - 1) + moodEntry.mood;
    this.stats.averageMood = totalMood / this.stats.totalEntries;
  }
  
  return this.save();
};

// Virtual para nome completo
userSchema.virtual('fullName').get(function() {
  return this.name;
});

// Virtual para status do usuário
userSchema.virtual('status').get(function() {
  if (!this.isActive) return 'inactive';
  const daysSinceLastActive = Math.floor((Date.now() - this.lastActive) / (1000 * 60 * 60 * 24));
  if (daysSinceLastActive <= 1) return 'active';
  if (daysSinceLastActive <= 7) return 'recent';
  return 'away';
});

module.exports = mongoose.model('User', userSchema);
