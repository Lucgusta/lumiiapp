import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const NotificationSystem = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  // Configurações de lembretes padrão
  const defaultReminders = [
    {
      id: 'morning',
      title: 'Bom dia! 🌅',
      message: 'Como você está se sentindo hoje?',
      time: '09:00',
      enabled: true,
      type: 'mood'
    },
    {
      id: 'afternoon',
      title: 'Pausa para reflexão ☕',
      message: 'Que tal fazer uma pausa e registrar como está seu dia?',
      time: '15:00',
      enabled: true,
      type: 'mood'
    },
    {
      id: 'evening',
      title: 'Fim do dia 🌙',
      message: 'Reflita sobre seu dia e registre seu humor',
      time: '20:00',
      enabled: true,
      type: 'mood'
    },
    {
      id: 'exercise',
      title: 'Hora do exercício 💪',
      message: 'Dedique alguns minutos para cuidar do seu corpo',
      time: '18:00',
      enabled: false,
      type: 'exercise'
    },
    {
      id: 'meditation',
      title: 'Momento de paz 🧘',
      message: 'Respire fundo e pratique a meditação',
      time: '07:00',
      enabled: false,
      type: 'meditation'
    }
  ];

  useEffect(() => {
    // Carregar lembretes salvos ou usar padrões
    const savedReminders = localStorage.getItem('lumii_reminders');
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders));
    } else {
      setReminders(defaultReminders);
      localStorage.setItem('lumii_reminders', JSON.stringify(defaultReminders));
    }

    // Carregar notificações salvas
    const savedNotifications = localStorage.getItem('lumii_notifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }

    // Configurar intervalos de verificação
    const checkInterval = setInterval(checkReminders, 60000); // Verificar a cada minuto
    const notificationInterval = setInterval(checkNotifications, 30000); // Verificar notificações a cada 30s

    return () => {
      clearInterval(checkInterval);
      clearInterval(notificationInterval);
    };
  }, []);

  const checkReminders = () => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);
    
    reminders.forEach(reminder => {
      if (reminder.enabled && reminder.time === currentTime) {
        showReminderNotification(reminder);
      }
    });
  };

  const checkNotifications = () => {
    // Verificar se há notificações pendentes
    const pendingNotifications = notifications.filter(n => !n.read);
    if (pendingNotifications.length > 0) {
      const nextNotification = pendingNotifications[0];
      showNotificationMessage(nextNotification);
    }
  };

  const showReminderNotification = (reminder) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(reminder.title, {
        body: reminder.message,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: reminder.id,
        requireInteraction: true
      });
    } else {
      // Fallback para navegadores sem suporte a notificações
      showNotificationMessage({
        title: reminder.title,
        message: reminder.message,
        type: reminder.type
      });
    }

    // Adicionar à lista de notificações
    const newNotification = {
      id: Date.now(),
      title: reminder.title,
      message: reminder.message,
      type: reminder.type,
      timestamp: new Date().toISOString(),
      read: false
    };

    addNotification(newNotification);
  };

  const showNotificationMessage = (notification) => {
    setNotificationMessage(notification);
    setShowNotification(true);
    
    // Auto-hide após 5 segundos
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);
  };

  const addNotification = (notification) => {
    const updatedNotifications = [notification, ...notifications].slice(0, 50); // Manter apenas as 50 mais recentes
    setNotifications(updatedNotifications);
    localStorage.setItem('lumii_notifications', JSON.stringify(updatedNotifications));
  };

  const markNotificationAsRead = (notificationId) => {
    const updatedNotifications = notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('lumii_notifications', JSON.stringify(updatedNotifications));
  };

  const deleteNotification = (notificationId) => {
    const updatedNotifications = notifications.filter(n => n.id !== notificationId);
    setNotifications(updatedNotifications);
    localStorage.setItem('lumii_notifications', JSON.stringify(updatedNotifications));
  };

  const toggleReminder = (reminderId) => {
    const updatedReminders = reminders.map(r => 
      r.id === reminderId ? { ...r, enabled: !r.enabled } : r
    );
    setReminders(updatedReminders);
    localStorage.setItem('lumii_reminders', JSON.stringify(updatedReminders));
  };

  const updateReminderTime = (reminderId, newTime) => {
    const updatedReminders = reminders.map(r => 
      r.id === reminderId ? { ...r, time: newTime } : r
    );
    setReminders(updatedReminders);
    localStorage.setItem('lumii_reminders', JSON.stringify(updatedReminders));
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        addNotification({
          id: Date.now(),
          title: 'Notificações Ativadas! 🔔',
          message: 'Agora você receberá lembretes personalizados',
          type: 'system',
          timestamp: new Date().toISOString(),
          read: false
        });
      }
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'mood': return '😊';
      case 'exercise': return '💪';
      case 'meditation': return '🧘';
      case 'achievement': return '🏆';
      case 'system': return '⚙️';
      default: return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'mood': return 'bg-blue-100 text-blue-800';
      case 'exercise': return 'bg-green-100 text-green-800';
      case 'meditation': return 'bg-purple-100 text-purple-800';
      case 'achievement': return 'bg-yellow-100 text-yellow-800';
      case 'system': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Floating Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 max-w-sm">
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 animate-slide-in">
            <div className="flex items-start space-x-3">
              <div className="text-2xl">{getNotificationIcon(notificationMessage.type)}</div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{notificationMessage.title}</h4>
                <p className="text-sm text-gray-600">{notificationMessage.message}</p>
              </div>
              <button
                onClick={() => setShowNotification(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Configurações de Notificações</h3>
          <button
            onClick={requestNotificationPermission}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Ativar Notificações
          </button>
        </div>

        <div className="space-y-4">
          {reminders.map(reminder => (
            <div key={reminder.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getNotificationIcon(reminder.type)}</div>
                <div>
                  <h4 className="font-medium text-gray-900">{reminder.title}</h4>
                  <p className="text-sm text-gray-600">{reminder.message}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="time"
                  value={reminder.time}
                  onChange={(e) => updateReminderTime(reminder.id, e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                />
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    reminder.enabled
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {reminder.enabled ? 'Ativo' : 'Inativo'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Histórico de Notificações</h3>
        
        {notifications.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🔔</div>
            <p className="text-gray-600">Nenhuma notificação ainda</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {notifications.map(notification => (
              <div
                key={notification.id}
                className={`flex items-start space-x-3 p-3 rounded-lg border transition-colors ${
                  notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="text-xl">{getNotificationIcon(notification.type)}</div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{notification.title}</h4>
                  <p className="text-sm text-gray-600">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(notification.timestamp).toLocaleString('pt-BR')}
                  </p>
                </div>
                <div className="flex space-x-2">
                  {!notification.read && (
                    <button
                      onClick={() => markNotificationAsRead(notification.id)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Marcar como lida
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              addNotification({
                id: Date.now(),
                title: 'Lembrete Personalizado 📝',
                message: 'Você pode criar lembretes personalizados nas configurações',
                type: 'system',
                timestamp: new Date().toISOString(),
                read: false
              });
            }}
            className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <div className="text-2xl mb-2">📝</div>
            <div className="text-sm font-medium text-blue-900">Criar Lembrete</div>
          </button>
          <button
            onClick={() => {
              addNotification({
                id: Date.now(),
                title: 'Parabéns! 🎉',
                message: 'Você completou 7 dias seguidos registrando seu humor!',
                type: 'achievement',
                timestamp: new Date().toISOString(),
                read: false
              });
            }}
            className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors"
          >
            <div className="text-2xl mb-2">🏆</div>
            <div className="text-sm font-medium text-yellow-900">Testar Conquista</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSystem;
