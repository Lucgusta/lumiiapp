import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mock users data (same as in seed-mock.js)
  const mockUsers = [
    {
      id: 'admin-001',
      name: 'Admin Lumii',
      email: 'admin@lumii.com',
      password: 'admin123',
      role: 'admin',
      isActive: true,
      stats: {
        totalEntries: 0,
        currentStreak: 0,
        longestStreak: 0,
        averageMood: 0,
        totalExercises: 0
      }
    },
    {
      id: 'mod-001',
      name: 'Moderador Teste',
      email: 'mod@lumii.com',
      password: 'mod123',
      role: 'moderator',
      isActive: true,
      stats: {
        totalEntries: 0,
        currentStreak: 0,
        longestStreak: 0,
        averageMood: 0,
        totalExercises: 0
      }
    },
    {
      id: 'user-001',
      name: 'Usuário Teste',
      email: 'user@lumii.com',
      password: 'user123',
      role: 'user',
      isActive: true,
      stats: {
        totalEntries: 0,
        currentStreak: 0,
        longestStreak: 0,
        averageMood: 0,
        totalExercises: 0
      }
    }
  ];

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('lumii_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Erro ao carregar usuário salvo:', error);
        localStorage.removeItem('lumii_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Find user in mock data
      const foundUser = mockUsers.find(u => 
        u.email === email && u.password === password && u.isActive
      );

      if (!foundUser) {
        throw new Error('Email ou senha incorretos');
      }

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = foundUser;
      
      // Save to localStorage
      localStorage.setItem('lumii_user', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      
      return { success: true, user: userWithoutPassword };
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if email already exists
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('Email já está em uso');
      }

      // Create new user
      const newUser = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: 'user',
        isActive: true,
        createdAt: new Date(),
        stats: {
          totalEntries: 0,
          currentStreak: 0,
          longestStreak: 0,
          averageMood: 0,
          totalExercises: 0
        }
      };

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = newUser;
      
      // Save to localStorage
      localStorage.setItem('lumii_user', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      
      return { success: true, user: userWithoutPassword };
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('lumii_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    localStorage.setItem('lumii_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser,
    mockUsers // For testing purposes
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
