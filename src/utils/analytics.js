class Analytics {
  constructor() {
    this.events = [];
    this.sessionStart = Date.now();
    this.sessionId = this.generateSessionId();
    this.userId = null;
    this.isEnabled = true;
    this.batchSize = 10;
    this.flushInterval = 30000; // 30 segundos
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.startPeriodicFlush();
    this.trackPageView();
    
    console.log('📊 Analytics inicializado com sucesso');
  }

  // Gerar ID único para a sessão
  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Configurar ID do usuário
  setUserId(id) {
    this.userId = id;
    console.log('👤 User ID configurado:', id);
  }

  // Habilitar/desabilitar analytics
  setEnabled(enabled) {
    this.isEnabled = enabled;
    console.log(`📊 Analytics ${enabled ? 'habilitado' : 'desabilitado'}`);
  }

  // Rastrear evento básico
  trackEvent(category, action, label = null, value = null, customData = {}) {
    if (!this.isEnabled) return;

    const event = {
      category,
      action,
      label,
      value,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId,
      url: window.location.pathname,
      userAgent: navigator.userAgent,
      ...customData
    };

    this.events.push(event);
    
    // Log para desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Analytics Event:', event);
    }

    // Flush automático se atingir o tamanho do batch
    if (this.events.length >= this.batchSize) {
      this.flush();
    }
  }

  // Rastrear visualização de página
  trackPageView(page = window.location.pathname, title = document.title) {
    this.trackEvent('Navigation', 'Page View', page, null, {
      pageTitle: title,
      referrer: document.referrer
    });
  }

  // Rastrear ações do usuário
  trackUserAction(action, details = {}) {
    this.trackEvent('User Action', action, null, null, details);
  }

  // Rastrear performance
  trackPerformance(metric, value, details = {}) {
    this.trackEvent('Performance', metric, null, value, details);
  }

  // Rastrear erros
  trackError(error, context = {}) {
    this.trackEvent('Error', error.message || 'Unknown Error', error.stack, null, {
      errorType: error.name,
      errorCode: error.code,
      ...context
    });
  }

  // Rastrear uso de funcionalidades
  trackFeatureUsage(feature, action = 'used', details = {}) {
    this.trackEvent('Feature Usage', action, feature, null, details);
  }

  // Rastrear tempo de sessão
  trackSessionDuration() {
    const duration = Date.now() - this.sessionStart;
    this.trackEvent('Session', 'Duration', null, duration);
    return duration;
  }

  // Configurar listeners de eventos
  setupEventListeners() {
    // Rastrear cliques em elementos importantes
    document.addEventListener('click', (e) => {
      if (e.target.matches('button, .btn, [data-analytics]')) {
        const action = e.target.dataset.analytics || e.target.textContent;
        const element = e.target.tagName.toLowerCase();
        const classes = e.target.className;
        
        this.trackUserAction('Button Click', { 
          action, 
          element, 
          classes,
          text: e.target.textContent?.trim()
        });
      }
    });

    // Rastrear mudanças de rota
    let currentPath = window.location.pathname;
    const observer = new MutationObserver(() => {
      if (window.location.pathname !== currentPath) {
        currentPath = window.location.pathname;
        this.trackPageView();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Rastrear erros JavaScript
    window.addEventListener('error', (e) => {
      this.trackError(e.error || e, { 
        filename: e.filename, 
        lineno: e.lineno, 
        colno: e.colno 
      });
    });

    // Rastrear rejeições de promises
    window.addEventListener('unhandledrejection', (e) => {
      this.trackError(new Error(e.reason), { type: 'unhandledrejection' });
    });

    // Rastrear performance da página
    if ('performance' in window) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          const perfData = performance.getEntriesByType('navigation')[0];
          if (perfData) {
            this.trackPerformance('Page Load Time', perfData.loadEventEnd - perfData.loadEventStart);
            this.trackPerformance('DOM Content Loaded', perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart);
          }
        }, 0);
      });
    }
  }

  // Enviar eventos para o servidor
  async sendToServer(events) {
    try {
      const response = await fetch('/api/analytics/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ events })
      });

      if (response.ok) {
        console.log('✅ Analytics enviado com sucesso');
        return true;
      } else {
        console.warn('⚠️ Erro ao enviar analytics:', response.status);
        return false;
      }
    } catch (error) {
      console.error('❌ Erro ao enviar analytics:', error);
      return false;
    }
  }

  // Flush de eventos para o servidor
  async flush() {
    if (this.events.length === 0) return;

    const eventsToSend = [...this.events];
    this.events = [];

    const success = await this.sendToServer(eventsToSend);
    
    if (!success) {
      // Se falhou, armazenar localmente para retry posterior
      this.storeOfflineEvents(eventsToSend);
    }
  }

  // Armazenar eventos offline
  storeOfflineEvents(events) {
    try {
      const offlineEvents = JSON.parse(localStorage.getItem('lumii_offline_events') || '[]');
      offlineEvents.push(...events);
      localStorage.setItem('lumii_offline_events', JSON.stringify(offlineEvents));
      console.log('💾 Eventos armazenados offline para retry posterior');
    } catch (error) {
      console.error('❌ Erro ao armazenar eventos offline:', error);
    }
  }

  // Tentar enviar eventos offline
  async retryOfflineEvents() {
    try {
      const offlineEvents = JSON.parse(localStorage.getItem('lumii_offline_events') || '[]');
      if (offlineEvents.length === 0) return;

      const success = await this.sendToServer(offlineEvents);
      if (success) {
        localStorage.removeItem('lumii_offline_events');
        console.log('✅ Eventos offline enviados com sucesso');
      }
    } catch (error) {
      console.error('❌ Erro ao tentar enviar eventos offline:', error);
    }
  }

  // Iniciar flush periódico
  startPeriodicFlush() {
    setInterval(() => {
      this.flush();
    }, this.flushInterval);
  }

  // Obter estatísticas da sessão
  getSessionStats() {
    const duration = Date.now() - this.sessionStart;
    const totalEvents = this.events.length;
    
    return {
      sessionId: this.sessionId,
      userId: this.userId,
      sessionDuration: duration,
      eventsCount: totalEvents,
      isEnabled: this.isEnabled,
      startTime: new Date(this.sessionStart).toISOString()
    };
  }

  // Obter estatísticas gerais
  getStats() {
    const sessionStats = this.getSessionStats();
    const eventCategories = {};
    
    // Contar eventos por categoria
    this.events.forEach(event => {
      eventCategories[event.category] = (eventCategories[event.category] || 0) + 1;
    });

    return {
      ...sessionStats,
      eventCategories,
      totalEvents: this.events.length
    };
  }

  // Limpar dados da sessão
  clear() {
    this.events = [];
    this.sessionStart = Date.now();
    this.sessionId = this.generateSessionId();
    console.log('🧹 Analytics limpo');
  }
}

// Instância global do analytics
const analytics = new Analytics();

// Exportar instância e classe
export { Analytics };
export default analytics;
