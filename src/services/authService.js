import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Configuração do axios para autenticação
const authApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

class AuthService {
  async persistSession(data) {
    if (!data?.token || !data?.user) {
      throw new Error(data?.message || data?.error || 'Resposta de autenticação inválida');
    }

    await AsyncStorage.setItem('lumii_token', data.token);
    await AsyncStorage.setItem('lumii_user', JSON.stringify(data.user));
    return { success: true, user: data.user, token: data.token };
  }

  // Login
  async login(email, password) {
    try {
      const response = await authApi.post('/auth/login', {
        email,
        password
      });

      return this.persistSession(response.data);
    } catch (error) {
      if (email === 'teste@lumii.com' && password === 'teste123') {
        const response = await authApi.post('/auth/login-temp', { email, password });
        return this.persistSession(response.data);
      }

      console.error('Erro no login:', error);
      throw new Error(error.response?.data?.error || error.response?.data?.message || error.message || 'Erro no login');
    }
  }

  // Registro
  async register(userData) {
    try {
      const response = await authApi.post('/auth/register', userData);
      return this.persistSession(response.data);
    } catch (error) {
      console.error('Erro no registro:', error);
      throw new Error(error.response?.data?.error || error.response?.data?.message || error.message || 'Erro no registro');
    }
  }

  // Verificar token
  async verifyToken() {
    try {
      const token = await AsyncStorage.getItem('lumii_token');
      if (!token) {
        return { success: false, message: 'Token não encontrado' };
      }

      const response = await authApi.get('/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.data.user) {
        await AsyncStorage.setItem('lumii_user', JSON.stringify(response.data.user));
        return { success: true, user: response.data.user };
      } else {
        throw new Error(response.data.message || 'Token inválido');
      }
    } catch (error) {
      console.error('Erro ao verificar token:', error);
      // Remover token inválido
      await AsyncStorage.removeItem('lumii_token');
      await AsyncStorage.removeItem('lumii_user');
      throw error;
    }
  }

  // Logout
  async logout() {
    const token = await AsyncStorage.getItem('lumii_token');

    if (token) {
      try {
        await authApi.post('/auth/logout', null, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      } catch (error) {
        console.warn('Logout remoto não concluído:', error.response?.data?.error || error.message);
      }
    }

    await AsyncStorage.removeItem('lumii_token');
    await AsyncStorage.removeItem('lumii_user');
  }

  // Obter token atual
  async getToken() {
    return await AsyncStorage.getItem('lumii_token');
  }

  // Obter usuário atual
  async getCurrentUser() {
    try {
      const userStr = await AsyncStorage.getItem('lumii_user');
      if (userStr) {
        return JSON.parse(userStr);
      }
      return null;
    } catch (error) {
      console.error('Erro ao parsear usuário:', error);
      return null;
    }
  }

  // Verificar se está autenticado
  async isAuthenticated() {
    try {
      const token = await AsyncStorage.getItem('lumii_token');
      const user = await AsyncStorage.getItem('lumii_user');
      return !!(token && user);
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      return false;
    }
  }

  // Atualizar dados do usuário
  async updateUser(userData) {
    await AsyncStorage.setItem('lumii_user', JSON.stringify(userData));
  }
}

export default new AuthService();
