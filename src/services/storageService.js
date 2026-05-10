import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  // Salvar dados
  async setItem(key, value) {
    try {
      if (typeof value === 'object') {
        await AsyncStorage.setItem(key, JSON.stringify(value));
      } else {
        await AsyncStorage.setItem(key, value);
      }
    } catch (error) {
      console.error(`Erro ao salvar ${key}:`, error);
      throw error;
    }
  }

  // Obter dados
  async getItem(key, defaultValue = null) {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value === null) {
        return defaultValue;
      }
      
      // Tentar fazer parse como JSON, se falhar retorna como string
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    } catch (error) {
      console.error(`Erro ao obter ${key}:`, error);
      return defaultValue;
    }
  }

  // Remover dados
  async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Erro ao remover ${key}:`, error);
      throw error;
    }
  }

  // Limpar todos os dados
  async clear() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Erro ao limpar storage:', error);
      throw error;
    }
  }

  // Obter todas as chaves
  async getAllKeys() {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Erro ao obter chaves:', error);
      return [];
    }
  }

  // Verificar se uma chave existe
  async hasKey(key) {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.includes(key);
    } catch (error) {
      console.error(`Erro ao verificar chave ${key}:`, error);
      return false;
    }
  }

  // Obter múltiplos itens
  async multiGet(keys) {
    try {
      return await AsyncStorage.multiGet(keys);
    } catch (error) {
      console.error('Erro ao obter múltiplos itens:', error);
      return [];
    }
  }

  // Salvar múltiplos itens
  async multiSet(keyValuePairs) {
    try {
      await AsyncStorage.multiSet(keyValuePairs);
    } catch (error) {
      console.error('Erro ao salvar múltiplos itens:', error);
      throw error;
    }
  }
}

export default new StorageService();
