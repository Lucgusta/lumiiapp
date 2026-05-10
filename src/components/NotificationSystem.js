import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Switch,
  Dimensions,
  Alert,
} from 'react-native';
import storageService from '../services/storageService';

const { width, height } = Dimensions.get('window');

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    message: '',
    time: '09:00',
    days: [],
    enabled: true,
  });

  // Lembretes padrão
  const defaultReminders = [
    {
      id: 'mood_check',
      title: 'Check-in de Humor',
      message: 'Como você está se sentindo hoje?',
      time: '09:00',
      days: [1, 2, 3, 4, 5, 6, 0], // Todos os dias
      enabled: true,
      type: 'mood',
    },
    {
      id: 'exercise_reminder',
      title: 'Hora do Exercício',
      message: 'Reserve um tempo para se exercitar!',
      time: '18:00',
      days: [1, 2, 3, 4, 5], // Segunda a sexta
      enabled: true,
      type: 'exercise',
    },
    {
      id: 'meditation_reminder',
      title: 'Momento de Meditação',
      message: 'Respire fundo e relaxe por alguns minutos',
      time: '20:00',
      days: [0, 6], // Fins de semana
      enabled: true,
      type: 'wellness',
    },
  ];

  // Carregar dados salvos
  useEffect(() => {
    loadNotificationData();
  }, []);

  const loadNotificationData = async () => {
    try {
      const savedReminders = await storageService.getItem('lumii_reminders', defaultReminders);
      const savedNotifications = await storageService.getItem('lumii_notifications', []);

      setReminders(savedReminders);
      setNotifications(savedNotifications);
    } catch (error) {
      console.error('Erro ao carregar dados de notificações:', error);
    }
  };

  // Salvar lembretes
  const saveReminders = async (updatedReminders) => {
    try {
      await storageService.setItem('lumii_notifications', updatedReminders);
    } catch (error) {
      console.error('Erro ao salvar lembretes:', error);
    }
  };

  // Salvar notificações
  const saveNotifications = async (updatedNotifications) => {
    try {
      await storageService.setItem('lumii_notifications', updatedNotifications);
    } catch (error) {
      console.error('Erro ao salvar notificações:', error);
    }
  };

  // Adicionar novo lembrete
  const addReminder = async () => {
    if (!newReminder.title.trim() || !newReminder.message.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    const reminder = {
      id: Date.now().toString(),
      ...newReminder,
      type: 'custom',
    };

    const updatedReminders = [...reminders, reminder];
    setReminders(updatedReminders);
    await saveReminders(updatedReminders);

    // Resetar formulário
    setNewReminder({
      title: '',
      message: '',
      time: '09:00',
      days: [],
      enabled: true,
    });

    setShowAddReminder(false);
    Alert.alert('Sucesso', 'Lembrete adicionado com sucesso!');
  };

  // Toggle lembrete
  const toggleReminder = async (id) => {
    const updatedReminders = reminders.map(reminder =>
      reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
    );
    setReminders(updatedReminders);
    await saveReminders(updatedReminders);
  };

  // Deletar lembrete
  const deleteReminder = async (id) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir este lembrete?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            const updatedReminders = reminders.filter(reminder => reminder.id !== id);
            setReminders(updatedReminders);
            await saveReminders(updatedReminders);
          },
        },
      ]
    );
  };

  // Marcar notificação como lida
  const markAsRead = async (id) => {
    const updatedNotifications = notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    );
    setNotifications(updatedNotifications);
    await saveNotifications(updatedNotifications);
  };

  // Deletar notificação
  const deleteNotification = async (id) => {
    const updatedNotifications = notifications.filter(notification => notification.id !== id);
    setNotifications(updatedNotifications);
    await saveNotifications(updatedNotifications);
  };

  // Limpar todas as notificações
  const clearAllNotifications = async () => {
    Alert.alert(
      'Confirmar Limpeza',
      'Tem certeza que deseja limpar todas as notificações?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            setNotifications([]);
            await saveNotifications([]);
          },
        },
      ]
    );
  };

  // Obter nome do dia da semana
  const getDayName = (dayNumber) => {
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    return days[dayNumber];
  };

  // Obter cor do tipo de notificação
  const getNotificationColor = (type) => {
    const colors = {
      mood: '#3b82f6',
      exercise: '#10b981',
      wellness: '#8b5cf6',
      reminder: '#f59e0b',
      achievement: '#ef4444',
      insight: '#06b6d4',
      custom: '#6b7280',
    };
    return colors[type] || '#6b7280';
  };

  // Obter ícone do tipo de notificação
  const getNotificationIcon = (type) => {
    const icons = {
      mood: '😊',
      exercise: '💪',
      wellness: '🧘',
      reminder: '⏰',
      achievement: '🏆',
      insight: '💡',
      custom: '📝',
    };
    return icons[type] || '📝';
  };

  // Obter notificações não lidas
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notificações</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowAddReminder(true)}
          >
            <Text style={styles.headerButtonText}>+ Lembrete</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowSettings(true)}
          >
            <Text style={styles.headerButtonText}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Estatísticas */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{notifications.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{unreadCount}</Text>
          <Text style={styles.statLabel}>Não lidas</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{reminders.filter(r => r.enabled).length}</Text>
          <Text style={styles.statLabel}>Ativos</Text>
        </View>
      </View>

      {/* Lembretes */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Lembretes</Text>
          <Text style={styles.sectionSubtitle}>
            {reminders.filter(r => r.enabled).length} ativos
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {reminders.map((reminder) => (
            <View key={reminder.id} style={styles.reminderCard}>
              <View style={styles.reminderHeader}>
                <Text style={styles.reminderIcon}>{getNotificationIcon(reminder.type)}</Text>
                <Switch
                  value={reminder.enabled}
                  onValueChange={() => toggleReminder(reminder.id)}
                  trackColor={{ false: '#e5e7eb', true: '#3b82f6' }}
                  thumbColor={reminder.enabled ? '#ffffff' : '#ffffff'}
                />
              </View>
              <Text style={styles.reminderTitle}>{reminder.title}</Text>
              <Text style={styles.reminderMessage}>{reminder.message}</Text>
              <Text style={styles.reminderTime}>{reminder.time}</Text>
              <View style={styles.reminderDays}>
                {reminder.days.map((day) => (
                  <Text key={day} style={styles.dayBadge}>
                    {getDayName(day)}
                  </Text>
                ))}
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteReminder(reminder.id)}
              >
                <Text style={styles.deleteButtonText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Notificações */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Notificações</Text>
          {notifications.length > 0 && (
            <TouchableOpacity onPress={clearAllNotifications}>
              <Text style={styles.clearButton}>Limpar todas</Text>
            </TouchableOpacity>
          )}
        </View>
        <ScrollView style={styles.notificationsList} showsVerticalScrollIndicator={false}>
          {notifications.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>🔔</Text>
              <Text style={styles.emptyStateTitle}>Nenhuma notificação</Text>
              <Text style={styles.emptyStateText}>
                Suas notificações aparecerão aqui
              </Text>
            </View>
          ) : (
            notifications.map((notification) => (
              <TouchableOpacity
                key={notification.id}
                style={[
                  styles.notificationCard,
                  !notification.read && styles.notificationUnread,
                ]}
                onPress={() => markAsRead(notification.id)}
              >
                <View style={styles.notificationIcon}>
                  <Text style={styles.notificationIconText}>
                    {getNotificationIcon(notification.type)}
                  </Text>
                </View>
                <View style={styles.notificationContent}>
                  <Text style={styles.notificationTitle}>{notification.title}</Text>
                  <Text style={styles.notificationMessage}>{notification.message}</Text>
                  <Text style={styles.notificationTime}>
                    {new Date(notification.timestamp).toLocaleString('pt-BR')}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.notificationDelete}
                  onPress={() => deleteNotification(notification.id)}
                >
                  <Text style={styles.notificationDeleteText}>×</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>

      {/* Modal Adicionar Lembrete */}
      <Modal
        visible={showAddReminder}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAddReminder(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Novo Lembrete</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Título do lembrete"
              value={newReminder.title}
              onChangeText={(text) => setNewReminder({ ...newReminder, title: text })}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Mensagem"
              value={newReminder.message}
              onChangeText={(text) => setNewReminder({ ...newReminder, message: text })}
              multiline
            />
            
            <TextInput
              style={styles.input}
              placeholder="Horário (HH:MM)"
              value={newReminder.time}
              onChangeText={(text) => setNewReminder({ ...newReminder, time: text })}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowAddReminder(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addButton} onPress={addReminder}>
                <Text style={styles.addButtonText}>Adicionar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Configurações */}
      <Modal
        visible={showSettings}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowSettings(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Configurações</Text>
            
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Notificações Push</Text>
              <Switch value={true} />
            </View>
            
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Som</Text>
              <Switch value={true} />
            </View>
            
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Vibração</Text>
              <Switch value={true} />
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowSettings(false)}
            >
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  headerButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textTransform: 'uppercase',
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  clearButton: {
    fontSize: 14,
    color: '#ef4444',
    fontWeight: '500',
  },
  reminderCard: {
    width: 200,
    backgroundColor: '#ffffff',
    padding: 16,
    marginRight: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  reminderIcon: {
    fontSize: 24,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  reminderMessage: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 18,
  },
  reminderTime: {
    fontSize: 12,
    color: '#3b82f6',
    fontWeight: '500',
    marginBottom: 8,
  },
  reminderDays: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  dayBadge: {
    fontSize: 10,
    color: '#6b7280',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#ef4444',
  },
  notificationsList: {
    paddingHorizontal: 16,
  },
  notificationCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notificationUnread: {
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
    backgroundColor: '#f0f9ff',
  },
  notificationIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#dbeafe',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationIconText: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 18,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
  notificationDelete: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDeleteText: {
    fontSize: 20,
    color: '#ef4444',
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    width: width - 40,
    maxHeight: height * 0.8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  settingLabel: {
    fontSize: 16,
    color: '#1f2937',
  },
  closeButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NotificationSystem;
