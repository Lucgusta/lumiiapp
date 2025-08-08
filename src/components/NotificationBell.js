import React, { useState, useEffect } from 'react';
import { getStorageData } from '../utils/storage';

export default function NotificationBell() {
  const [hasNotifications, setHasNotifications] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    // Verificar se o usuário não registrou humor hoje
    const data = getStorageData();
    const today = new Date().toDateString();
    const lastEntryDate = data.lastEntryDate ? new Date(data.lastEntryDate).toDateString() : null;
    
    if (lastEntryDate !== today) {
      setHasNotifications(true);
    }
  }, []);

  const notifications = [
    {
      id: 1,
      title: 'Como você está hoje?',
      message: 'Registre seu humor para acompanhar seu bem-estar',
      time: 'Agora',
      type: 'mood'
    },
    {
      id: 2,
      title: 'Hora do exercício!',
      message: 'Que tal fazer uma meditação de 5 minutos?',
      time: 'Há 2h',
      type: 'exercise'
    }
  ];

  function handleNotificationClick(notification) {
    if (notification.type === 'mood') {
      // Redirecionar para home para registrar humor
      window.location.href = '/';
    } else if (notification.type === 'exercise') {
      // Redirecionar para exercícios
      window.location.href = '/exercicios';
    }
    setShowDropdown(false);
  }

  function markAllAsRead() {
    setHasNotifications(false);
    setShowDropdown(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2 text-text-primary hover:text-primary transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        
        {hasNotifications && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
        )}
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-text-primary">Notificações</h3>
              <button
                onClick={markAllAsRead}
                className="text-sm text-primary hover:text-primary-dark"
              >
                Marcar como lidas
              </button>
            </div>
          </div>
          
          <div className="max-h-64 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-text-secondary">
                Nenhuma notificação
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-medium text-text-primary">{notification.title}</h4>
                    <span className="text-xs text-text-secondary">{notification.time}</span>
                  </div>
                  <p className="text-sm text-text-secondary">{notification.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
} 