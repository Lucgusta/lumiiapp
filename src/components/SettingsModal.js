import React, { useState, useEffect } from 'react';
import { getSettings, updateSettings, clearAllData, getStorageData } from '../utils/storage';

export default function SettingsModal({ isOpen, onClose }) {
  const [settings, setSettings] = useState({
    notifications: true,
    dailyReminder: true,
    reminderTime: '09:00',
    theme: 'light',
    language: 'pt-BR'
  });

  useEffect(() => {
    if (isOpen) {
      const savedSettings = getSettings();
      setSettings(prev => ({ ...prev, ...savedSettings }));
    }
  }, [isOpen]);

  function handleSettingChange(key, value) {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    updateSettings(newSettings);
  }

  function handleClearData() {
    if (window.confirm('Tem certeza que deseja apagar todos os dados? Esta ação não pode ser desfeita.')) {
      clearAllData();
      onClose();
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Configurações</h2>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            {/* Notificações */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Notificações</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-text-secondary">Ativar notificações</span>
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                    className="w-4 h-4 text-primary rounded focus:ring-primary"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-text-secondary">Lembrete diário</span>
                  <input
                    type="checkbox"
                    checked={settings.dailyReminder}
                    onChange={(e) => handleSettingChange('dailyReminder', e.target.checked)}
                    className="w-4 h-4 text-primary rounded focus:ring-primary"
                  />
                </label>

                {settings.dailyReminder && (
                  <div>
                    <label className="block text-sm text-text-secondary mb-1">
                      Horário do lembrete
                    </label>
                    <input
                      type="time"
                      value={settings.reminderTime}
                      onChange={(e) => handleSettingChange('reminderTime', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Aparência */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Aparência</h3>
              <div>
                <label className="block text-sm text-text-secondary mb-1">
                  Tema
                </label>
                <select
                  value={settings.theme}
                  onChange={(e) => handleSettingChange('theme', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="light">Claro</option>
                  <option value="dark">Escuro</option>
                  <option value="auto">Automático</option>
                </select>
              </div>
            </div>

            {/* Idioma */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Idioma</h3>
              <div>
                <label className="block text-sm text-text-secondary mb-1">
                  Idioma
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => handleSettingChange('language', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>

            {/* Dados */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Dados</h3>
              <div className="space-y-3">
                <div className="text-sm text-text-secondary">
                  <p>Registros no diário: {getStorageData().entries.length}</p>
                  <p>Exercícios completados: {getStorageData().exercises.filter(ex => ex.completed).length}</p>
                  <p>Registros de humor: {getStorageData().entries.length}</p>
                </div>
                
                <button
                  onClick={handleClearData}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Apagar todos os dados
                </button>
              </div>
            </div>

            {/* Sobre */}
            <div>
              <h3 className="font-medium text-text-primary mb-3">Sobre</h3>
              <div className="text-sm text-text-secondary space-y-2">
                <p><strong>Mente em Dia - Lumii</strong></p>
                <p>Versão 1.0.0</p>
                <p>Um app para cuidar da sua saúde mental com carinho e tecnologia.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 