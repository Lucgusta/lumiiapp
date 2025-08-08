import React, { useState, useEffect } from 'react';
import audioManager from '../utils/audioManager';

const AudioPerformanceMonitor = () => {
  const [performanceStats, setPerformanceStats] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateStats = () => {
      if (audioManager) {
        setPerformanceStats(audioManager.getPerformanceStats());
      }
    };

    // Atualizar stats a cada 2 segundos
    const interval = setInterval(updateStats, 2000);
    updateStats(); // Atualizar imediatamente

    return () => clearInterval(interval);
  }, []);

  const handleOptimize = () => {
    if (audioManager) {
      const success = audioManager.optimizePerformance();
      if (success) {
        console.log('Performance otimizada com sucesso');
      }
    }
  };

  const handleClearCache = () => {
    if (audioManager) {
      audioManager.clearAudioCache();
      console.log('Cache limpo');
    }
  };

  if (!performanceStats) {
    return null;
  }

  return (
    <div className="fixed bottom-20 right-4 z-50">
      {/* Botão toggle */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg mb-2"
        title="Monitor de Performance"
      >
        📊
      </button>

      {/* Painel de monitoramento */}
      {isVisible && (
        <div className="bg-white rounded-lg shadow-xl p-4 w-80 border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">📊 Monitor de Performance</h3>
            <button
              onClick={() => setIsVisible(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {/* Status do sistema */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Status:</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                performanceStats.isInitialized 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {performanceStats.isInitialized ? 'Ativo' : 'Inativo'}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Contexto de Áudio:</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                performanceStats.audioContextState === 'running' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {performanceStats.audioContextState}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Cache:</span>
              <span className="text-sm font-medium">
                {performanceStats.cacheStats.size}/{performanceStats.cacheStats.maxSize}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Volume:</span>
              <span className="text-sm font-medium">
                {Math.round(performanceStats.currentVolume * 100)}%
              </span>
            </div>

            {/* Áudios ativos */}
            <div className="border-t pt-3">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Áudios Ativos:</h4>
              <div className="space-y-1">
                {Object.entries(performanceStats.activeAudio).map(([key, active]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 capitalize">{key}:</span>
                    <span className={`w-2 h-2 rounded-full ${
                      active ? 'bg-green-500' : 'bg-gray-300'
                    }`}></span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ações */}
            <div className="border-t pt-3 space-y-2">
              <button
                onClick={handleOptimize}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 px-3 rounded transition-colors"
              >
                ⚡ Otimizar Performance
              </button>
              <button
                onClick={handleClearCache}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm py-2 px-3 rounded transition-colors"
              >
                🗑️ Limpar Cache
              </button>
            </div>

            {/* Informações do cache */}
            {performanceStats.cacheStats.urls.length > 0 && (
              <div className="border-t pt-3">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Arquivos em Cache:</h4>
                <div className="max-h-20 overflow-y-auto">
                  {performanceStats.cacheStats.urls.map((url, index) => (
                    <div key={index} className="text-xs text-gray-500 truncate">
                      {url.split('/').pop()}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioPerformanceMonitor; 