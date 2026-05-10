import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import storageService from '../services/storageService';

const { width } = Dimensions.get('window');

const EditProfileModal = ({ visible, onClose, onSuccess }) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    bio: '',
    age: '',
    location: '',
    interests: [],
    avatar: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [originalProfile, setOriginalProfile] = useState(null);

  // Interesses disponíveis
  const availableInterests = [
    'Meditação', 'Yoga', 'Exercícios', 'Leitura', 'Música',
    'Arte', 'Culinária', 'Viagem', 'Tecnologia', 'Natureza',
    'Esportes', 'Dança', 'Fotografia', 'Jardinagem', 'Voluntariado'
  ];

  // Carregar perfil atual
  useEffect(() => {
    if (visible) {
      loadCurrentProfile();
    }
  }, [visible]);

  const loadCurrentProfile = async () => {
    try {
      const currentUser = await storageService.getItem('lumii_user');
      if (currentUser) {
        const userProfile = {
          name: currentUser.name || '',
          email: currentUser.email || '',
          bio: currentUser.bio || '',
          age: currentUser.age || '',
          location: currentUser.location || '',
          interests: currentUser.interests || [],
          avatar: currentUser.avatar || null,
        };
        setProfile(userProfile);
        setOriginalProfile(userProfile);
      }
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
    }
  };

  const handleSubmit = async () => {
    // Validações
    if (!profile.name.trim()) {
      Alert.alert('Erro', 'Por favor, insira seu nome');
      return;
    }

    if (!profile.email.trim()) {
      Alert.alert('Erro', 'Por favor, insira seu email');
      return;
    }

    // Validação básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(profile.email)) {
      Alert.alert('Erro', 'Por favor, insira um email válido');
      return;
    }

    setIsLoading(true);

    try {
      // Verificar se o usuário está autenticado
      const token = await storageService.getItem('lumii_token');
      if (!token) {
        Alert.alert('Erro', 'Usuário não autenticado');
        return;
      }

      // Obter usuário atual
      const currentUser = await storageService.getItem('lumii_user');
      if (!currentUser) {
        Alert.alert('Erro', 'Usuário não encontrado');
        return;
      }

      // Atualizar perfil
      const updatedUser = {
        ...currentUser,
        name: profile.name.trim(),
        email: profile.email.trim(),
        bio: profile.bio.trim(),
        age: profile.age ? parseInt(profile.age) : null,
        location: profile.location.trim(),
        interests: profile.interests,
        avatar: profile.avatar,
        updatedAt: new Date().toISOString(),
      };

      // Salvar no storage
      await storageService.setItem('lumii_user', updatedUser);

      Alert.alert(
        'Sucesso',
        'Perfil atualizado com sucesso!',
        [
          {
            text: 'OK',
            onPress: () => {
              onSuccess(updatedUser);
              onClose();
            },
          },
        ]
      );
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      Alert.alert('Erro', 'Erro ao atualizar perfil. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    // Restaurar perfil original
    if (originalProfile) {
      setProfile(originalProfile);
    }
    onClose();
  };

  const toggleInterest = (interest) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const hasChanges = () => {
    if (!originalProfile) return false;
    return JSON.stringify(profile) !== JSON.stringify(originalProfile);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Editar Perfil</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
            {/* Avatar */}
            <View style={styles.avatarSection}>
              <View style={styles.avatarContainer}>
                {profile.avatar ? (
                  <Image source={{ uri: profile.avatar }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarPlaceholderText}>
                      {profile.name ? profile.name.charAt(0).toUpperCase() : '?'}
                    </Text>
                  </View>
                )}
              </View>
              <TouchableOpacity style={styles.changeAvatarButton}>
                <Text style={styles.changeAvatarButtonText}>Alterar Foto</Text>
              </TouchableOpacity>
            </View>

            {/* Informações Básicas */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Informações Básicas</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nome *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Seu nome completo"
                  value={profile.name}
                  onChangeText={(text) => setProfile({ ...profile, name: text })}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="seu@email.com"
                  value={profile.email}
                  onChangeText={(text) => setProfile({ ...profile, email: text })}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Idade</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Sua idade"
                  value={profile.age}
                  onChangeText={(text) => setProfile({ ...profile, age: text })}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Localização</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Sua cidade/país"
                  value={profile.location}
                  onChangeText={(text) => setProfile({ ...profile, location: text })}
                  autoCapitalize="words"
                />
              </View>
            </View>

            {/* Biografia */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sobre Você</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Biografia</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Conte um pouco sobre você..."
                  value={profile.bio}
                  onChangeText={(text) => setProfile({ ...profile, bio: text })}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
                <Text style={styles.inputHint}>
                  {profile.bio.length}/200 caracteres
                </Text>
              </View>
            </View>

            {/* Interesses */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Interesses</Text>
              <Text style={styles.sectionSubtitle}>
                Selecione os temas que te interessam
              </Text>
              
              <View style={styles.interestsGrid}>
                {availableInterests.map((interest) => (
                  <TouchableOpacity
                    key={interest}
                    style={[
                      styles.interestChip,
                      profile.interests.includes(interest) && styles.interestChipSelected
                    ]}
                    onPress={() => toggleInterest(interest)}
                  >
                    <Text style={[
                      styles.interestChipText,
                      profile.interests.includes(interest) && styles.interestChipTextSelected
                    ]}>
                      {interest}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Ações */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleClose}
              disabled={isLoading}
            >
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.saveButton,
                (!hasChanges() || isLoading) && styles.saveButtonDisabled
              ]}
              onPress={handleSubmit}
              disabled={!hasChanges() || isLoading}
            >
              <Text style={styles.saveButtonText}>
                {isLoading ? 'Salvando...' : 'Salvar Alterações'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    width: width - 20,
    maxHeight: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#6b7280',
    fontWeight: 'bold',
  },
  form: {
    flex: 1,
  },
  avatarSection: {
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderText: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  changeAvatarButton: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  changeAvatarButtonText: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  inputHint: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'right',
  },
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  interestChipSelected: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  interestChipText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  interestChipTextSelected: {
    color: '#ffffff',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EditProfileModal;
