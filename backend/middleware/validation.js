const { body, validationResult } = require('express-validator');

// Middleware para capturar erros de validação
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Dados de entrada inválidos',
      errors: errors.array()
    });
  }
  next();
};

// Validação para metas
const validateGoal = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Título deve ter entre 3 e 100 caracteres'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Descrição não pode ter mais de 500 caracteres'),
  
  body('type')
    .isIn(['mood', 'exercise', 'wellness', 'social', 'learning', 'personal'])
    .withMessage('Tipo de meta inválido'),
  
  body('category')
    .optional()
    .isIn(['daily', 'weekly', 'monthly', 'yearly'])
    .withMessage('Categoria inválida'),
  
  body('targetValue')
    .isFloat({ min: 1 })
    .withMessage('Valor alvo deve ser um número maior que 0'),
  
  body('unit')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Unidade não pode ter mais de 50 caracteres'),
  
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Prioridade inválida'),
  
  body('targetDate')
    .isISO8601()
    .withMessage('Data alvo deve ser uma data válida')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Data alvo deve ser no futuro');
      }
      return true;
    }),
  
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags deve ser um array'),
  
  body('tags.*')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Cada tag não pode ter mais de 50 caracteres'),
  
  body('reminderSettings.enabled')
    .optional()
    .isBoolean()
    .withMessage('Configuração de lembrete deve ser um booleano'),
  
  body('reminderSettings.frequency')
    .optional()
    .isIn(['daily', 'weekly', 'monthly'])
    .withMessage('Frequência de lembrete inválida'),
  
  body('reminderSettings.time')
    .optional()
    .matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Horário deve estar no formato HH:MM'),
  
  handleValidationErrors
];

// Validação para insights semanais
const validateWeeklyInsight = [
  body('weekStart')
    .isISO8601()
    .withMessage('Data de início da semana deve ser uma data válida'),
  
  body('weekEnd')
    .isISO8601()
    .withMessage('Data de fim da semana deve ser uma data válida'),
  
  body('insights')
    .isArray({ min: 1 })
    .withMessage('Deve ter pelo menos um insight'),
  
  body('insights.*.type')
    .isIn(['positive', 'insight', 'recommendation', 'achievement', 'alert'])
    .withMessage('Tipo de insight inválido'),
  
  body('insights.*.title')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Título do insight deve ter entre 5 e 200 caracteres'),
  
  body('insights.*.description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Descrição do insight deve ter entre 10 e 1000 caracteres'),
  
  body('insights.*.category')
    .isIn(['mood', 'exercise', 'wellness', 'social', 'productivity', 'general'])
    .withMessage('Categoria do insight inválida'),
  
  body('insights.*.confidence')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Confiança deve ser entre 0 e 100'),
  
  body('insights.*.priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Prioridade inválida'),
  
  handleValidationErrors
];

// Validação para recompensas
const validateReward = [
  body('level')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Nível deve ser um número inteiro maior que 0'),
  
  body('experience')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Experiência não pode ser negativa'),
  
  body('points')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Pontos não podem ser negativos'),
  
  body('achievements')
    .optional()
    .isArray()
    .withMessage('Conquistas deve ser um array'),
  
  body('achievements.*.id')
    .optional()
    .trim()
    .isLength({ min: 1 })
    .withMessage('ID da conquista é obrigatório'),
  
  body('achievements.*.title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Título da conquista deve ter entre 1 e 100 caracteres'),
  
  body('achievements.*.category')
    .optional()
    .isIn(['mood', 'exercise', 'wellness', 'social', 'streak', 'milestone'])
    .withMessage('Categoria da conquista inválida'),
  
  body('achievements.*.rarity')
    .optional()
    .isIn(['common', 'rare', 'epic', 'legendary'])
    .withMessage('Raridade inválida'),
  
  body('rewards')
    .optional()
    .isArray()
    .withMessage('Recompensas deve ser um array'),
  
  body('rewards.*.id')
    .optional()
    .trim()
    .isLength({ min: 1 })
    .withMessage('ID da recompensa é obrigatório'),
  
  body('rewards.*.title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Título da recompensa deve ter entre 1 e 100 caracteres'),
  
  body('rewards.*.type')
    .optional()
    .isIn(['badge', 'title', 'theme', 'feature', 'bonus'])
    .withMessage('Tipo de recompensa inválido'),
  
  body('rewards.*.category')
    .optional()
    .isIn(['daily', 'weekly', 'monthly', 'special', 'milestone'])
    .withMessage('Categoria da recompensa inválida'),
  
  handleValidationErrors
];

// Validação para usuários
const validateUser = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Nome deve ter entre 2 e 50 caracteres'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email inválido'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter pelo menos 6 caracteres'),
  
  body('role')
    .optional()
    .isIn(['user', 'admin', 'moderator'])
    .withMessage('Função inválida'),
  
  handleValidationErrors
];

// Validação para entrada de humor
const validateMoodEntry = [
  body('mood')
    .isInt({ min: 1, max: 10 })
    .withMessage('Humor deve ser entre 1 e 10'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notas não podem ter mais de 500 caracteres'),
  
  body('activities')
    .optional()
    .isArray()
    .withMessage('Atividades deve ser um array'),
  
  body('activities.*')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Cada atividade não pode ter mais de 100 caracteres'),
  
  handleValidationErrors
];

// Validação para exercícios
const validateExercise = [
  body('type')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Tipo de exercício deve ter entre 2 e 100 caracteres'),
  
  body('duration')
    .isInt({ min: 1 })
    .withMessage('Duração deve ser um número inteiro maior que 0'),
  
  body('intensity')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Intensidade inválida'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notas não podem ter mais de 500 caracteres'),
  
  handleValidationErrors
];

module.exports = {
  validateGoal,
  validateWeeklyInsight,
  validateReward,
  validateUser,
  validateMoodEntry,
  validateExercise,
  handleValidationErrors
};
