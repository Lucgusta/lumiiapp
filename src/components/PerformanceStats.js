import React, { useState, useEffect } from 'react';
import performanceOptimizer from '../utils/performanceOptimizer';

const PerformanceStats = () => {
  const [stats, setStats] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const updateStats = () => {
      if (performanceOptimizer) {
        setStats(performanceOptimizer.getPerformanceMetrics());
      }
    };

    // Atualizar stats a cada 5 segundos
    const interval = setInterval(updateStats, 5000);
    updateStats(); // Atualizar imediatamente

    return () => clearInterval(interval);
  }, []);

  const handleForceOptimization = () => {
    if (performanceOptimizer) {
      performanceOptimizer.forceOptimization();
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatUptime = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  };

  if (!stats) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      {/* Botão toggle */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-gray-800 hover:bg-gray-700 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg mb-2 text-sm"
        title="Estatísticas de Performance"
      >
        ⚡
      </button>

      {/* Painel de estatísticas */}
      {isVisible && (
        <div className="bg-white rounded-lg shadow-xl p-4 w-72 border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">⚡ Performance</h3>
            <div className="flex gap-1">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-gray-500 hover:text-gray-700 text-sm"
                title={isExpanded ? "Recolher" : "Expandir"}
              >
                {isExpanded ? "−" : "+"}
              </button>
              <button
                onClick={() => setIsVisible(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Estatísticas básicas */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Status:</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                stats.isOptimizing 
                  ? 'bg-yellow-100 text-yellow-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {stats.isOptimizing ? 'Otimizando' : 'Ativo'}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Memória:</span>
              <span className="text-xs font-medium">
                {stats.memoryUsage > 0 ? `${Math.round(stats.memoryUsage * 100)}%` : 'N/A'}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Cache Áudio:</span>
              <span className="text-xs font-medium">
                {stats.audioCacheSize} arquivos
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Componentes:</span>
              <span className="text-xs font-medium">
                {stats.activeComponents}
              </span>
            </div>

            {stats.lastOptimization && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Última otimização:</span>
                <span className="text-xs font-medium">
                  {formatUptime(stats.uptime)}
                </span>
              </div>
            )}
          </div>

          {/* Estatísticas expandidas */}
          {isExpanded && (
            <div className="border-t pt-3 mt-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Verificação:</span>
                <span className="text-xs font-medium">
                  {stats.lastCheck ? new Date(stats.lastCheck).toLocaleTimeString() : 'N/A'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Uptime:</span>
                <span className="text-xs font-medium">
                  {formatUptime(stats.uptime)}
                </span>
              </div>

              {/* Barra de progresso de memória */}
              {stats.memoryUsage > 0 && (
                <div className="mt-2">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-gray-600">Uso de Memória</span>
                    <span className="text-xs font-medium">{Math.round(stats.memoryUsage * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div 
                      className={`h-1 rounded-full transition-all duration-300 ${
                        stats.memoryUsage > 0.8 ? 'bg-red-500' : 
                        stats.memoryUsage > 0.6 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${stats.memoryUsage * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Ações */}
          <div className="border-t pt-3 mt-3">
            <button
              onClick={handleForceOptimization}
              disabled={stats.isOptimizing}
              className={`w-full text-xs py-2 px-3 rounded transition-colors ${
                stats.isOptimizing
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {stats.isOptimizing ? 'Otimizando...' : '🔄 Forçar Otimização'}
            </button>
          </div>

          {/* Indicadores visuais */}
          <div className="flex justify-center gap-1 mt-3">
            <div className={`w-2 h-2 rounded-full ${
              stats.memoryUsage > 0.8 ? 'bg-red-500' : 
              stats.memoryUsage > 0.6 ? 'bg-yellow-500' : 'bg-green-500'
            }`} title="Memória"></div>
            <div className={`w-2 h-2 rounded-full ${
              stats.audioCacheSize > 8 ? 'bg-yellow-500' : 'bg-green-500'
            }`} title="Cache de Áudio"></div>
            <div className={`w-2 h-2 rounded-full ${
              stats.activeComponents > 100 ? 'bg-yellow-500' : 'bg-green-500'
            }`} title="Componentes Ativos"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceStats; 