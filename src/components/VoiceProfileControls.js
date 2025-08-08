import React, { useState, useEffect } from 'react';
import voiceEnhancer from '../utils/voiceEnhancer';

const VoiceProfileControls = () => {
  const [currentProfile, setCurrentProfile] = useState('natural');
  const [isEnhanced, setIsEnhanced] = useState(true);
  const [availableProfiles, setAvailableProfiles] = useState([]);
  const [isTraining, setIsTraining] = useState(false);
  const [customProfile, setCustomProfile] = useState({
    name: '',
    pitch: 0.9,
    rate: 0.75,
    volume: 0.8,
    emphasis: 1.1,
    pauseMultiplier: 1.2
  });

  useEffect(() => {
    // Inicializar sistema de voz aprimorada
    voiceEnhancer.init();
    setAvailableProfiles(voiceEnhancer.getAvailableProfiles());
    setCurrentProfile(voiceEnhancer.currentProfile);
    setIsEnhanced(voiceEnhancer.enhancementEnabled);
  }, []);

  const handleProfileChange = (profileName) => {
    setCurrentProfile(profileName);
    voiceEnhancer.setVoiceProfile(profileName);
  };

  const handleEnhancementToggle = () => {
    const newState = !isEnhanced;
    setIsEnhanced(newState);
    voiceEnhancer.setEnhancementEnabled(newState);
  };

  const handleTestVoice = (profileName = currentProfile) => {
    const testText = 'Olá, esta é uma demonstração da voz aprimorada com inteligência artificial. A voz agora soa mais natural e humana.';
    
    voiceEnhancer.speakEnhancedText(testText, {
      profile: profileName,
      volume: 0.8,
      onStart: () => console.log('Teste de voz iniciado'),
      onEnd: () => console.log('Teste de voz finalizado')
    });
  };

  const handleTrainCustomProfile = () => {
    if (!customProfile.name.trim()) {
      alert('Por favor, insira um nome para o perfil personalizado');
      return;
    }

    setIsTraining(true);
    
    try {
      voiceEnhancer.trainVoiceProfile(customProfile.name, {
        pitch: customProfile.pitch,
        rate: customProfile.rate,
        volume: customProfile.volume,
        emphasis: customProfile.emphasis,
        pauseMultiplier: customProfile.pauseMultiplier
      });

      // Atualizar lista de perfis
      setAvailableProfiles(voiceEnhancer.getAvailableProfiles());
      
      // Limpar formulário
      setCustomProfile({
        name: '',
        pitch: 0.9,
        rate: 0.75,
        volume: 0.8,
        emphasis: 1.1,
        pauseMultiplier: 1.2
      });

      alert(`Perfil "${customProfile.name}" treinado com sucesso!`);
    } catch (error) {
      console.error('Erro ao treinar perfil:', error);
      alert('Erro ao treinar perfil personalizado');
    } finally {
      setIsTraining(false);
    }
  };

  const getProfileDescription = (profileName) => {
    const descriptions = {
      natural: 'Voz equilibrada e natural, ideal para uso geral',
      warm: 'Tom mais quente e acolhedor, perfeito para meditação',
      calm: 'Voz suave e tranquila, ideal para relaxamento',
      energetic: 'Tom mais vibrante e motivador, para exercícios ativos'
    };
    return descriptions[profileName] || 'Perfil personalizado';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="mr-2">🎤</span>
          Controles de Voz Aprimorada com IA
        </h3>
        <div className="flex items-center space-x-2">
          <label className="flex items-center text-sm text-gray-600">
            <input
              type="checkbox"
              checked={isEnhanced}
              onChange={handleEnhancementToggle}
              className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            IA Habilitada
          </label>
        </div>
      </div>

      {/* Perfis de Voz Disponíveis */}
      <div className="mb-6">
        <h4 className="text-md font-semibold text-gray-800 mb-3">Perfis de Voz</h4>
        <div className="grid grid-cols-2 gap-3">
          {availableProfiles.map((profile) => (
            <div
              key={profile}
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                currentProfile === profile
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleProfileChange(profile)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-medium text-gray-800 capitalize">{profile}</h5>
                  <p className="text-xs text-gray-600 mt-1">
                    {getProfileDescription(profile)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTestVoice(profile);
                  }}
                  className="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors"
                >
                  Testar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Perfil Atual */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-md font-semibold text-gray-800 mb-2">Perfil Atual: {currentProfile}</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Tom:</span>
            <span className="ml-2 font-medium">
              {voiceEnhancer.getCurrentProfileSettings()?.pitch || 0.9}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Velocidade:</span>
            <span className="ml-2 font-medium">
              {voiceEnhancer.getCurrentProfileSettings()?.rate || 0.75}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Volume:</span>
            <span className="ml-2 font-medium">
              {voiceEnhancer.getCurrentProfileSettings()?.volume || 0.8}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Ênfase:</span>
            <span className="ml-2 font-medium">
              {voiceEnhancer.getCurrentProfileSettings()?.emphasis || 1.1}
            </span>
          </div>
        </div>
      </div>

      {/* Treinar Perfil Personalizado */}
      <div className="mb-6">
        <h4 className="text-md font-semibold text-gray-800 mb-3">Treinar Perfil Personalizado</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome do Perfil
            </label>
            <input
              type="text"
              value={customProfile.name}
              onChange={(e) => setCustomProfile({...customProfile, name: e.target.value})}
              placeholder="Ex: minha-voz"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tom: {customProfile.pitch}
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={customProfile.pitch}
                onChange={(e) => setCustomProfile({...customProfile, pitch: parseFloat(e.target.value)})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Velocidade: {customProfile.rate}
              </label>
              <input
                type="range"
                min="0.1"
                max="2.0"
                step="0.05"
                value={customProfile.rate}
                onChange={(e) => setCustomProfile({...customProfile, rate: parseFloat(e.target.value)})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Volume: {customProfile.volume}
              </label>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={customProfile.volume}
                onChange={(e) => setCustomProfile({...customProfile, volume: parseFloat(e.target.value)})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ênfase: {customProfile.emphasis}
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={customProfile.emphasis}
                onChange={(e) => setCustomProfile({...customProfile, emphasis: parseFloat(e.target.value)})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
          
          <button
            onClick={handleTrainCustomProfile}
            disabled={isTraining || !customProfile.name.trim()}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
              isTraining || !customProfile.name.trim()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-purple-500 text-white hover:bg-purple-600 hover:shadow-md'
            }`}
          >
            {isTraining ? '🔄 Treinando...' : '🎯 Treinar Perfil Personalizado'}
          </button>
        </div>
      </div>

      {/* Informações Técnicas */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-md font-semibold text-gray-800 mb-2">Tecnologias de IA Utilizadas</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Processamento de linguagem natural para pausas</p>
          <p>• Equalização inteligente de frequências vocais</p>
          <p>• Compressão dinâmica para voz mais natural</p>
          <p>• Seleção automática da melhor voz disponível</p>
          <p>• Aprimoramento de pronúncia em português</p>
          <p>• Variação de velocidade e entonação</p>
        </div>
      </div>
    </div>
  );
};

export default VoiceProfileControls; 