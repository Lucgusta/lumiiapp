import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Home from './pages/Home';
import Diario from './pages/Diario';
import Exercicios from './pages/Exercicios';
import Apoio from './pages/Apoio';
import Dicas from './pages/Dicas';
import Login from './pages/Login';
import AnimationDemo from './components/AnimationDemo';
import BottomNav from './components/BottomNav';
import PerformanceStats from './components/PerformanceStats';
import performanceOptimizer from './utils/performanceOptimizer';

// Componente para rotas protegidas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Componente principal da aplicação
const AppContent = () => {
  // Inicializar otimizador de performance
  useEffect(() => {
    // Configurar otimizações específicas para a aplicação
    performanceOptimizer.configureOptimizations({
      checkInterval: 30000, // 30 segundos
      maxCacheSize: 10,
      maxComponents: 500,
      enableMemoryCheck: true,
      enableAnimationOptimization: true,
      enableDOMCleanup: true
    });

    console.log('🚀 Aplicação inicializada com otimizador de performance');
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/diario" element={
          <ProtectedRoute>
            <Diario />
          </ProtectedRoute>
        } />
        <Route path="/exercicios" element={
          <ProtectedRoute>
            <Exercicios />
          </ProtectedRoute>
        } />
        <Route path="/apoio" element={
          <ProtectedRoute>
            <Apoio />
          </ProtectedRoute>
        } />
        <Route path="/dicas" element={
          <ProtectedRoute>
            <Dicas />
          </ProtectedRoute>
        } />
        <Route path="/animacoes" element={
          <ProtectedRoute>
            <AnimationDemo />
          </ProtectedRoute>
        } />
      </Routes>
      <ProtectedRoute>
        <BottomNav />
      </ProtectedRoute>
      <PerformanceStats />
    </BrowserRouter>
  );
};

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App; 