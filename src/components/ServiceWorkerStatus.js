import React, { useState, useEffect } from 'react';
import analytics from '../utils/analytics';

const ServiceWorkerStatus = () => {
  const [swStatus, setSwStatus] = useState({
    isSupported: false,
    isRegistered: false,
    isActive: false,
    version: null,
    error: null
  });

  const [pwaStatus, setPwaStatus] = useState({
    isInstallable: false,
    isInstalled: false,
    deferredPrompt: null
  });

  useEffect(() => {
    checkServiceWorkerStatus();
    checkPWAStatus();
    setupEventListeners();
  }, []);

  const checkServiceWorkerStatus = async () => {
    if ('serviceWorker' in navigator) {
      setSwStatus(prev => ({ ...prev, isSupported: true }));
      
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration) {
          setSwStatus(prev => ({ 
            ...prev, 
            isRegistered: true,
            isActive: registration.active !== null,
            version: registration.scope
          }));
        }
      } catch (error) {
        setSwStatus(prev => ({ ...prev, error: error.message }));
      }
    }
  };

  const checkPWAStatus = () => {
    // Verificar se é instalável
    const isInstallable = window.matchMedia('(display-mode: standalone)').matches ||
                         window.navigator.standalone === true;
    
    setPwaStatus(prev => ({ ...prev, isInstallable, isInstalled: isInstallable }));
  };

  const setupEventListeners = () => {
    // Interceptar prompt de instalação
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setPwaStatus(prev => ({ ...prev, deferredPrompt: e }));
    });

    // Verificar se foi instalado
    window.addEventListener('appinstalled', () => {
      setPwaStatus(prev => ({ ...prev, isInstalled: true }));
      analytics.trackEvent('PWA', 'App Installed');
    });

    // Verificar mudanças no service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        setSwStatus(prev => ({ ...prev, isActive: true }));
      });
    }
  };

  const installPWA = async () => {
    if (pwaStatus.deferredPrompt) {
      pwaStatus.deferredPrompt.prompt();
      const { outcome } = await pwaStatus.deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        analytics.trackEvent('PWA', 'Install Accepted');
      } else {
        analytics.trackEvent('PWA', 'Install Declined');
      }
      
      setPwaStatus(prev => ({ ...prev, deferredPrompt: null }));
    }
  };

  const updateServiceWorker = async () => {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration && registration.waiting) {
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          analytics.trackEvent('ServiceWorker', 'Update Triggered');
        }
      } catch (error) {
        console.error('Erro ao atualizar SW:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    if (status) return 'text-green-600 bg-green-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusIcon = (status) => {
    return status ? '✅' : '❌';
  };

  if (!swStatus.isSupported) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
        <div className="flex items-center">
          <span className="text-yellow-600 text-lg mr-2">⚠️</span>
          <div>
            <h3 className="font-medium text-yellow-800">Service Worker não suportado</h3>
            <p className="text-sm text-yellow-700">
              Seu navegador não suporta Service Workers. Algumas funcionalidades podem não estar disponíveis.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        🔧 Status do Sistema
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Service Worker Status */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-700">Service Worker</h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Suportado:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(swStatus.isSupported)}`}>
                {getStatusIcon(swStatus.isSupported)} {swStatus.isSupported ? 'Sim' : 'Não'}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Registrado:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(swStatus.isRegistered)}`}>
                {getStatusIcon(swStatus.isRegistered)} {swStatus.isRegistered ? 'Sim' : 'Não'}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Ativo:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(swStatus.isActive)}`}>
                {getStatusIcon(swStatus.isActive)} {swStatus.isActive ? 'Sim' : 'Não'}
              </span>
            </div>
          </div>
          
          {swStatus.isRegistered && (
            <button
              onClick={updateServiceWorker}
              className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
            >
              🔄 Atualizar SW
            </button>
          )}
        </div>

        {/* PWA Status */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-700">Progressive Web App</h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Instalável:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pwaStatus.isInstallable)}`}>
                {getStatusIcon(pwaStatus.isInstallable)} {pwaStatus.isInstallable ? 'Sim' : 'Não'}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Instalado:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pwaStatus.isInstalled)}`}>
                {getStatusIcon(pwaStatus.isInstalled)} {pwaStatus.isInstalled ? 'Sim' : 'Não'}
              </span>
            </div>
          </div>
          
          {pwaStatus.deferredPrompt && !pwaStatus.isInstalled && (
            <button
              onClick={installPWA}
              className="mt-2 px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors"
            >
              📱 Instalar App
            </button>
          )}
        </div>
      </div>

      {/* Informações Adicionais */}
      <div className="border-t border-gray-200 pt-4">
        <h4 className="font-medium text-gray-700 mb-2">Informações Técnicas</h4>
        <div className="text-xs text-gray-600 space-y-1">
          <div>User Agent: {navigator.userAgent.substring(0, 50)}...</div>
          <div>Online: {navigator.onLine ? 'Sim' : 'Não'}</div>
          <div>Storage: {navigator.storage ? 'Suportado' : 'Não suportado'}</div>
          <div>Push: {navigator.pushManager ? 'Suportado' : 'Não suportado'}</div>
        </div>
      </div>

      {/* Ações */}
      <div className="border-t border-gray-200 pt-4 mt-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={checkServiceWorkerStatus}
            className="px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200 transition-colors"
          >
            🔍 Verificar Status
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="px-3 py-2 bg-blue-100 text-blue-700 text-sm rounded hover:bg-blue-200 transition-colors"
          >
            🔄 Recarregar
          </button>
          
          <button
            onClick={() => analytics.trackEvent('ServiceWorker', 'Status Checked')}
            className="px-3 py-2 bg-purple-100 text-purple-700 text-sm rounded hover:bg-purple-200 transition-colors"
          >
            📊 Track Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceWorkerStatus;
