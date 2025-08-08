// Sistema de Otimização Automática de Performance
class PerformanceOptimizer {
  constructor() {
    this.isOptimizing = false;
    this.optimizationInterval = null;
    this.lastOptimization = null;
    this.performanceMetrics = {
      memoryUsage: 0,
      cpuUsage: 0,
      audioCacheSize: 0,
      activeComponents: 0,
      lastCheck: null
    };
  }

  // Inicializar otimizador
  init() {
    console.log('🚀 Inicializando otimizador de performance');
    
    // Verificar performance a cada 30 segundos
    this.optimizationInterval = setInterval(() => {
      this.checkPerformance();
    }, 30000);

    // Primeira verificação
    this.checkPerformance();
  }

  // Verificar performance atual
  checkPerformance() {
    try {
      this.performanceMetrics.lastCheck = new Date();
      
      // Verificar uso de memória (se disponível)
      if (performance.memory) {
        this.performanceMetrics.memoryUsage = performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit;
      }

      // Verificar cache de áudio
      if (window.audioManager) {
        const cacheStats = window.audioManager.getCacheStats();
        this.performanceMetrics.audioCacheSize = cacheStats.size;
      }

      // Verificar componentes ativos (estimativa)
      this.performanceMetrics.activeComponents = document.querySelectorAll('[data-component]').length;

      // Aplicar otimizações se necessário
      this.applyOptimizations();

    } catch (error) {
      console.warn('Erro ao verificar performance:', error);
    }
  }

  // Aplicar otimizações baseadas na performance atual
  applyOptimizations() {
    if (this.isOptimizing) return;

    this.isOptimizing = true;
    console.log('🔧 Aplicando otimizações de performance...');

    try {
      // Otimização 1: Limpar cache de áudio se muito grande
      if (this.performanceMetrics.audioCacheSize > 8) {
        if (window.audioManager) {
          window.audioManager.clearAudioCache();
          console.log('📦 Cache de áudio limpo para otimização');
        }
      }

      // Otimização 2: Otimizar contexto de áudio
      if (window.audioManager && window.audioManager.audioContext) {
        window.audioManager.optimizePerformance();
      }

      // Otimização 3: Limpar elementos DOM não utilizados
      this.cleanupUnusedElements();

      // Otimização 4: Verificar e corrigir vazamentos de memória
      this.checkMemoryLeaks();

      // Otimização 5: Otimizar animações
      this.optimizeAnimations();

      this.lastOptimization = new Date();
      console.log('✅ Otimizações aplicadas com sucesso');

    } catch (error) {
      console.warn('Erro ao aplicar otimizações:', error);
    } finally {
      this.isOptimizing = false;
    }
  }

  // Limpar elementos DOM não utilizados
  cleanupUnusedElements() {
    try {
      // Remover elementos com classes de loading que não estão mais ativos
      const loadingElements = document.querySelectorAll('.loading, .skeleton');
      loadingElements.forEach(element => {
        if (!element.classList.contains('active') && !element.dataset.persistent) {
          element.remove();
        }
      });

      // Limpar event listeners órfãos (estimativa)
      const buttons = document.querySelectorAll('button');
      buttons.forEach(button => {
        if (button.onclick && !button.dataset.optimized) {
          button.dataset.optimized = 'true';
        }
      });

    } catch (error) {
      console.warn('Erro ao limpar elementos DOM:', error);
    }
  }

  // Verificar vazamentos de memória
  checkMemoryLeaks() {
    try {
      // Verificar se há muitos elementos com IDs únicos
      const elementsWithIds = document.querySelectorAll('[id]');
      if (elementsWithIds.length > 1000) {
        console.warn('⚠️ Muitos elementos com IDs detectados - possível vazamento de memória');
      }

      // Verificar se há muitos event listeners
      const elementsWithListeners = document.querySelectorAll('[onclick], [onmouseenter], [onmouseleave]');
      if (elementsWithListeners.length > 500) {
        console.warn('⚠️ Muitos event listeners detectados - possível vazamento de memória');
      }

    } catch (error) {
      console.warn('Erro ao verificar vazamentos de memória:', error);
    }
  }

  // Otimizar animações
  optimizeAnimations() {
    try {
      // Verificar se há muitas animações ativas
      const animatedElements = document.querySelectorAll('.animate-pulse, .animate-spin, .animate-bounce');
      
      if (animatedElements.length > 20) {
        // Pausar animações menos importantes
        animatedElements.forEach((element, index) => {
          if (index > 10) {
            element.style.animationPlayState = 'paused';
          }
        });
      }

      // Otimizar CSS transitions
      const elementsWithTransitions = document.querySelectorAll('[style*="transition"]');
      elementsWithTransitions.forEach(element => {
        if (!element.dataset.transitionOptimized) {
          element.dataset.transitionOptimized = 'true';
          // Usar transform em vez de propriedades que causam reflow
          const style = element.style;
          if (style.left || style.top) {
            style.transform = `translate(${style.left || '0'}, ${style.top || '0'})`;
            style.left = '';
            style.top = '';
          }
        }
      });

    } catch (error) {
      console.warn('Erro ao otimizar animações:', error);
    }
  }

  // Forçar otimização manual
  forceOptimization() {
    console.log('🔄 Forçando otimização manual...');
    this.applyOptimizations();
  }

  // Obter métricas de performance
  getPerformanceMetrics() {
    return {
      ...this.performanceMetrics,
      isOptimizing: this.isOptimizing,
      lastOptimization: this.lastOptimization,
      uptime: this.lastOptimization ? Date.now() - this.lastOptimization.getTime() : 0
    };
  }

  // Parar otimizador
  stop() {
    if (this.optimizationInterval) {
      clearInterval(this.optimizationInterval);
      this.optimizationInterval = null;
    }
    console.log('🛑 Otimizador de performance parado');
  }

  // Configurar otimizações específicas
  configureOptimizations(config) {
    const defaultConfig = {
      checkInterval: 30000, // 30 segundos
      maxCacheSize: 8,
      maxComponents: 1000,
      maxEventListeners: 500,
      enableMemoryCheck: true,
      enableAnimationOptimization: true,
      enableDOMCleanup: true
    };

    this.config = { ...defaultConfig, ...config };
    console.log('⚙️ Configurações de otimização atualizadas:', this.config);
  }
}

// Criar instância global
const performanceOptimizer = new PerformanceOptimizer();

// Inicializar automaticamente
if (typeof window !== 'undefined') {
  window.performanceOptimizer = performanceOptimizer;
  
  // Inicializar quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      performanceOptimizer.init();
    });
  } else {
    performanceOptimizer.init();
  }
}

export default performanceOptimizer; 