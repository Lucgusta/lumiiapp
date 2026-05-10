class PushNotificationManager {
  constructor() {
    this.permission = 'default';
    this.subscription = null;
    this.isSupported = 'serviceWorker' in navigator && 'PushManager' in window;
    this.init();
  }

  async init() {
    if (!this.isSupported) {
      console.log('⚠️ Notificações push não são suportadas neste navegador');
      return;
    }

    try {
      // Registrar service worker
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('✅ Service Worker registrado:', registration);

      // Solicitar permissão
      this.permission = await Notification.requestPermission();
      
      if (this.permission === 'granted') {
        console.log('✅ Permissão para notificações concedida');
        await this.subscribeToPush();
      } else if (this.permission === 'denied') {
        console.log('❌ Permissão para notificações negada');
      } else {
        console.log('⏳ Permissão para notificações pendente');
      }
    } catch (error) {
      console.error('❌ Erro ao inicializar notificações push:', error);
    }
  }

  async subscribeToPush() {
    try {
      const registration = await navigator.serviceWorker.ready;
      
      // Verificar se já existe uma subscription
      let subscription = await registration.pushManager.getSubscription();
      
      if (!subscription) {
        // Criar nova subscription
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: this.urlBase64ToUint8Array(
            process.env.REACT_APP_VAPID_PUBLIC_KEY || 
            'BEl62iUYgUivxIkv69yViEuiBIa1HI0lKb6yduTqrWRPJA0e2tPvf4gXsrvQWqYDvZX4PT1dKq7u0cnufoEOWHE'
          )
        });
      }

      this.subscription = subscription;
      console.log('✅ Inscrito para notificações push');
      
      // Enviar subscription para o backend
      await this.sendSubscriptionToServer(subscription);
      
      return subscription;
    } catch (error) {
      console.error('❌ Erro ao se inscrever para push:', error);
      throw error;
    }
  }

  async sendNotification(title, options = {}) {
    if (this.permission !== 'granted') {
      console.log('⚠️ Permissão para notificações não concedida');
      return null;
    }

    try {
      const notification = new Notification(title, {
        icon: '/lumii-mascote.svg',
        badge: '/lumii-mascote.svg',
        requireInteraction: false,
        silent: false,
        ...options
      });

      // Configurar eventos da notificação
      notification.onclick = () => {
        window.focus();
        notification.close();
        
        // Aqui você pode adicionar navegação específica
        if (options.data && options.data.url) {
          window.location.href = options.data.url;
        }
      };

      notification.onclose = () => {
        console.log('📱 Notificação fechada pelo usuário');
      };

      notification.onshow = () => {
        console.log('📱 Notificação exibida');
      };

      return notification;
    } catch (error) {
      console.error('❌ Erro ao enviar notificação:', error);
      return null;
    }
  }

  // Notificações específicas do Lumii
  async sendWelcomeNotification() {
    return this.sendNotification('Bem-vindo ao Lumii! 🌟', {
      body: 'Comece sua jornada de bem-estar mental hoje mesmo',
      data: { url: '/' },
      requireInteraction: true
    });
  }

  async sendReminderNotification(type, message) {
    const titles = {
      exercise: '🏃‍♂️ Hora do exercício!',
      mood: '😊 Como você está se sentindo?',
      meditation: '🧘‍♀️ Momento de meditar',
      goal: '🎯 Lembrete de meta'
    };

    return this.sendNotification(titles[type] || '🔔 Lembrete do Lumii', {
      body: message,
      data: { type, url: '/' },
      requireInteraction: false
    });
  }

  async sendAchievementNotification(achievement) {
    return this.sendNotification('🏆 Nova conquista desbloqueada!', {
      body: `Parabéns! Você conquistou: ${achievement}`,
      data: { type: 'achievement', url: '/recompensas' },
      requireInteraction: true
    });
  }

  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  async sendSubscriptionToServer(subscription) {
    try {
      const response = await fetch('/api/notifications/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(subscription)
      });

      if (response.ok) {
        console.log('✅ Subscription enviada para o servidor');
      } else {
        console.warn('⚠️ Erro ao enviar subscription para o servidor');
      }
    } catch (error) {
      console.error('❌ Erro ao enviar subscription para o servidor:', error);
    }
  }

  async unsubscribe() {
    if (this.subscription) {
      try {
        await this.subscription.unsubscribe();
        this.subscription = null;
        console.log('✅ Inscrição cancelada com sucesso');
        return true;
      } catch (error) {
        console.error('❌ Erro ao cancelar inscrição:', error);
        return false;
      }
    }
    return false;
  }

  getStatus() {
    return {
      isSupported: this.isSupported,
      permission: this.permission,
      isSubscribed: !!this.subscription,
      subscription: this.subscription
    };
  }
}

export default new PushNotificationManager();
