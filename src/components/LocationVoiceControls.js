import React, { useState, useEffect } from 'react';

const LocationVoiceControls = () => {
  const [locationInfo, setLocationInfo] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Lista de países lusófonos e outros países comuns
  const countries = [
    { code: 'BR', name: 'Brasil', accent: 'Brasileiro' },
    { code: 'PT', name: 'Portugal', accent: 'Português' },
    { code: 'AO', name: 'Angola', accent: 'Angolano' },
    { code: 'MZ', name: 'Moçambique', accent: 'Moçambicano' },
    { code: 'CV', name: 'Cabo Verde', accent: 'Cabo-verdiano' },
    { code: 'GW', name: 'Guiné-Bissau', accent: 'Guineense' },
    { code: 'ST', name: 'São Tomé e Príncipe', accent: 'São-tomense' },
    { code: 'TL', name: 'Timor-Leste', accent: 'Timorense' },
    { code: 'MO', name: 'Macau', accent: 'Macaense' },
    { code: 'US', name: 'Estados Unidos', accent: 'Americano' },
    { code: 'GB', name: 'Reino Unido', accent: 'Britânico' },
    { code: 'ES', name: 'Espanha', accent: 'Espanhol' },
    { code: 'FR', name: 'França', accent: 'Francês' },
    { code: 'DE', name: 'Alemanha', accent: 'Alemão' },
    { code: 'IT', name: 'Itália', accent: 'Italiano' }
  ];

  useEffect(() => {
    loadLocationInfo();
  }, []);

  const loadLocationInfo = () => {
    if (window.voiceEnhancer) {
      const info = window.voiceEnhancer.getUserLocationInfo();
      setLocationInfo(info);
      
      if (info.country) {
        setSelectedCountry(info.country);
        setSelectedRegion(info.region);
      }
    }
  };

  const detectLocation = async () => {
    setIsLoading(true);
    setMessage('Detectando localização...');
    
    try {
      if (window.voiceEnhancer) {
        await window.voiceEnhancer.detectUserLocation();
        loadLocationInfo();
        setMessage('Localização detectada com sucesso!');
      }
    } catch (error) {
      setMessage('Erro ao detectar localização. Tente configurar manualmente.');
    } finally {
      setIsLoading(false);
    }
  };

  const setLocation = () => {
    if (!selectedCountry) {
      setMessage('Selecione um país');
      return;
    }

    setIsLoading(true);
    setMessage('Configurando localização...');

    try {
      if (window.voiceEnhancer) {
        window.voiceEnhancer.setUserLocation(selectedCountry, selectedRegion);
        loadLocationInfo();
        setMessage('Localização configurada com sucesso!');
      }
    } catch (error) {
      setMessage('Erro ao configurar localização');
    } finally {
      setIsLoading(false);
    }
  };

  const testVoice = () => {
    if (window.voiceEnhancer) {
      const testText = "Olá! Esta é uma demonstração da voz com sotaque baseado na sua localização. Como você pode ouvir, a pronúncia e entonação foram adaptadas para soar mais natural no seu país.";
      window.voiceEnhancer.speakEnhancedText(testText);
      setMessage('Testando voz com sotaque local...');
    }
  };

  const getCountryName = (code) => {
    const country = countries.find(c => c.code === code);
    return country ? country.name : code;
  };

  const getAccentName = (code) => {
    const country = countries.find(c => c.code === code);
    return country ? country.accent : 'Padrão';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        🌍 Configuração de Localização e Sotaque
      </h3>

      {/* Informações atuais */}
      {locationInfo && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <h4 className="font-medium text-blue-800 mb-2">Localização Atual:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="font-medium">País:</span> {getCountryName(locationInfo.country)}
            </div>
            <div>
              <span className="font-medium">Região:</span> {locationInfo.region}
            </div>
            <div>
              <span className="font-medium">Sotaque:</span> {getAccentName(locationInfo.profile)}
            </div>
            <div>
              <span className="font-medium">Detectado:</span> {locationInfo.detected ? '✅ Sim' : '❌ Não'}
            </div>
          </div>
        </div>
      )}

      {/* Detecção automática */}
      <div className="mb-4">
        <button
          onClick={detectLocation}
          disabled={isLoading}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          {isLoading ? '🔍 Detectando...' : '🔍 Detectar Localização Automaticamente'}
        </button>
      </div>

      {/* Configuração manual */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-700">Ou configure manualmente:</h4>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            País de Origem:
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Selecione um país</option>
            {countries.map(country => (
              <option key={country.code} value={country.code}>
                {country.name} ({country.accent})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Região (opcional):
          </label>
          <input
            type="text"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            placeholder="Ex: São Paulo, Lisboa, Luanda..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={setLocation}
          disabled={!selectedCountry || isLoading}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          {isLoading ? '⚙️ Configurando...' : '⚙️ Aplicar Configuração'}
        </button>
      </div>

      {/* Teste de voz */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button
          onClick={testVoice}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          🔊 Testar Voz com Sotaque Local
        </button>
      </div>

      {/* Mensagem de status */}
      {message && (
        <div className="mt-4 p-3 bg-gray-100 border border-gray-300 rounded-lg">
          <p className="text-sm text-gray-700">{message}</p>
        </div>
      )}

      {/* Informações adicionais */}
      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h4 className="font-medium text-yellow-800 mb-2">ℹ️ Como funciona:</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• A IA detecta automaticamente seu país de origem</li>
          <li>• Seleciona a voz mais adequada para seu sotaque</li>
          <li>• Ajusta pronúncia e entonação para soar mais natural</li>
          <li>• Funciona com países lusófonos e outros idiomas</li>
        </ul>
      </div>
    </div>
  );
};

export default LocationVoiceControls; 