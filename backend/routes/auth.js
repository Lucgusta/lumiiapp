const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const rateLimit = require('express-rate-limit');

const router = express.Router();

// Rate limiting para autenticação
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 tentativas por IP
  message: {
    error: 'Muitas tentativas de login. Tente novamente em 15 minutos.'
  }
});

// Gerar token JWT
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
};

// @route   POST /api/auth/register
// @desc    Registrar novo usuário
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validações
    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'Todos os campos são obrigatórios'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        error: 'Senha deve ter pelo menos 6 caracteres'
      });
    }

    // Verificar se usuário já existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: 'Email já está em uso'
      });
    }

    // Criar novo usuário
    const user = new User({
      name,
      email,
      password
    });

    await user.save();

    // Gerar token
    const token = generateToken(user._id);

    // Atualizar último login
    user.lastLogin = new Date();
    await user.save();

    res.status(201).json({
      message: 'Usuário criado com sucesso!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        stats: user.stats
      }
    });

  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   POST /api/auth/login-temp
// @desc    Login temporário para testes
// @access  Public
router.post('/login-temp', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Login temporário para desenvolvimento - sempre funciona com credenciais específicas
    if (email === 'teste@lumii.com' && password === 'teste123') {
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        name: 'Usuário Teste',
        email: 'teste@lumii.com',
        role: 'user',
        avatar: 'https://via.placeholder.com/150/3b82f6/ffffff?text=T',
        stats: {
          totalEntries: 15,
          currentStreak: 3,
          longestStreak: 8,
          averageMood: 3.8,
          totalExercises: 8
        },
        preferences: {
          theme: 'auto',
          notifications: { email: true, push: false, reminders: true }
        }
      };
      
      const token = generateToken(mockUser._id);
      
      return res.json({
        success: true,
        message: 'Login realizado com sucesso!',
        token,
        user: mockUser
      });
    }
    
    return res.status(401).json({
      success: false,
      error: 'Credenciais inválidas'
    });
  } catch (error) {
    console.error('Erro no login temporário:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor'
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login do usuário
// @access  Public
console.log('📝 Rota de login registrada');
router.post('/login', async (req, res) => {
  try {
    console.log('🚀 === ROTA DE LOGIN EXECUTADA ===');
    console.log('📨 Dados recebidos:', req.body);
    const { email, password } = req.body;
    console.log('🔐 Tentativa de login:', { email, password: password ? '***' : 'undefined' });
    console.log('🔐 Tipos:', { emailType: typeof email, passwordType: typeof password });

    // Validações
    if (!email || !password) {
      console.log('❌ Dados faltando:', { email: !!email, password: !!password });
      return res.status(400).json({
        success: false,
        error: 'Email e senha são obrigatórios'
      });
    }

    // Buscar usuário com senha
    console.log('🔍 Buscando usuário com email:', email);
    console.log('🔗 Estado da conexão MongoDB:', require('mongoose').connection.readyState);
    const user = await User.findOne({ email }).select('+password');
    console.log('👤 Usuário encontrado:', !!user);
    
    if (user) {
      console.log('✅ Dados do usuário:', {
        id: user._id,
        email: user.email,
        name: user.name,
        isActive: user.isActive,
        hasPassword: !!user.password
      });
    } else {
      console.log('❌ Nenhum usuário encontrado no banco para:', email);
      // Vamos verificar se há usuários no banco
      const totalUsers = await User.countDocuments();
      console.log('📊 Total de usuários no banco:', totalUsers);
    }
    
    if (!user) {
      console.log('❌ Usuário não encontrado para email:', email);
      return res.status(401).json({
        success: false,
        error: 'Credenciais inválidas'
      });
    }

    // Verificar se usuário está ativo
    if (!user.isActive) {
      console.log('❌ Usuário inativo:', email);
      return res.status(401).json({
        success: false,
        error: 'Conta desativada'
      });
    }

    // Verificar senha
    console.log('🔑 Verificando senha...');
    const isPasswordValid = await user.comparePassword(password);
    console.log('🔑 Senha válida:', isPasswordValid);
    
    if (!isPasswordValid) {
      console.log('❌ Senha inválida para:', email);
      return res.status(401).json({
        success: false,
        error: 'Credenciais inválidas'
      });
    }

    // Gerar token
    console.log('🎫 Gerando token para usuário ID:', user._id);
    const token = generateToken(user._id);
    console.log('🎫 Token gerado:', token ? 'Sim' : 'Não');

    // Atualizar último login
    user.lastLogin = new Date();
    await user.save();
    console.log('✅ Login realizado com sucesso para:', email);

    res.json({
      success: true,
      message: 'Login realizado com sucesso!',
      token,
      user: {
        _id: user._id,
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        stats: user.stats,
        preferences: user.preferences
      }
    });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   GET /api/auth/me
// @desc    Obter dados do usuário logado
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .select('-password')
      .populate('stats');

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        stats: user.stats,
        preferences: user.preferences,
        status: user.status
      }
    });

  } catch (error) {
    console.error('Erro ao obter usuário:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   POST /api/auth/logout
// @desc    Logout do usuário
// @access  Private
router.post('/logout', auth, async (req, res) => {
  try {
    // Em uma implementação mais robusta, você poderia invalidar o token
    // Por enquanto, apenas retornamos sucesso
    res.json({
      message: 'Logout realizado com sucesso'
    });

  } catch (error) {
    console.error('Erro no logout:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// @route   POST /api/auth/refresh
// @desc    Renovar token
// @access  Private
router.post('/refresh', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        stats: user.stats
      }
    });

  } catch (error) {
    console.error('Erro ao renovar token:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
