import React, { useState, useEffect } from 'react';
import audioManager from '../utils/audioManager';

const AudioControls = () => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [currentVolume, setCurrentVolume] = useState(0.7);
  const [selectedSound, setSelectedSound] = useState('nature');
  const [backgroundVolume, setBackgroundVolume] = useState(0.3);
  const [voiceVolume, setVoiceVolume] = useState(0.8);
  const [effectsVolume, setEffectsVolume] = useState(0.5);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioManager.init();
  }, []);

  const handleAudioToggle = () => {
    const newState = !isAudioEnabled;
    setIsAudioEnabled(newState);
    audioManager.setAudioEnabled(newState);
  };

  const handleVolumeChange = (volume) => {
    setCurrentVolume(volume);
    audioManager.setVolume(volume);
  };

  const handleBackgroundVolumeChange = (volume) => {
    setBackgroundVolume(volume);
    audioManager.setBackgroundVolume(volume);
  };

  const handleVoiceVolumeChange = (volume) => {
    setVoiceVolume(volume);
    audioManager.setVoiceVolume(volume);
  };

  const handleEffectsVolumeChange = (volume) => {
    setEffectsVolume(volume);
    audioManager.setEffectsVolume(volume);
  };

  const handleSoundChange = (soundType) => {
    setSelectedSound(soundType);
    audioManager.playBackgroundSound(soundType);
  };

  const handleTestSound = () => {
    if (isAudioEnabled) {
      setIsPlaying(true);
      audioManager.playBackgroundSound(selectedSound);
      console.log(`Testando som: ${selectedSound}`);
      
      // Resetar estado após 3 segundos
      setTimeout(() => {
        setIsPlaying(false);
      }, 3000);
    }
  };

  const handleStopSound = () => {
    audioManager.stopBackgroundSound();
    setIsPlaying(false);
  };

  const handleTestInterfaceSound = (soundType) => {
    audioManager.playInterfaceSound(soundType);
  };

  const handleTestMeditationSound = (type) => {
    audioManager.playMeditationSound(type);
  };

  const availableSounds = audioManager.getAvailableSounds();
  const interfaceSounds = audioManager.getInterfaceSounds();

  if (!audioManager.isAudioSupported()) {
    return (
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
        <strong>Aviso:</strong> Seu navegador não suporta recursos de áudio avançados.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="mr-2">🔊</span>
          Controles de Áudio Avançados
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          {isExpanded ? 'Ocultar Detalhes' : 'Mostrar Detalhes'}
        </button>
      </div>

      {/* Controles Básicos */}
      <div className="space-y-4">
        {/* Toggle de Áudio */}
        <div className="flex items-center justify-between">
          <label className="flex items-center text-gray-700">
            <input
              type="checkbox"
              checked={isAudioEnabled}
              onChange={handleAudioToggle}
              className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            Áudio Habilitado
          </label>
        </div>

        {/* Volume Principal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Volume Principal: {Math.round(currentVolume * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={currentVolume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        {/* Seleção de Som de Fundo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Som de Fundo
          </label>
          <div className="grid grid-cols-2 gap-2">
            {availableSounds.map((sound) => (
              <button
                key={sound.id}
                onClick={() => handleSoundChange(sound.id)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                  selectedSound === sound.id
                    ? 'bg-blue-100 border-blue-300 text-blue-700'
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {sound.name}
              </button>
            ))}
          </div>
        </div>

        {/* Botões de Teste */}
        <div className="flex space-x-2">
          <button
            onClick={handleTestSound}
            disabled={!isAudioEnabled || isPlaying}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              isAudioEnabled && !isPlaying
                ? 'bg-green-500 text-white hover:bg-green-600 hover:shadow-md' 
                : isPlaying
                ? 'bg-yellow-500 text-white animate-pulse'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isPlaying ? '🔊 Tocando...' : '🔊 Testar Som'}
          </button>
          <button
            onClick={handleStopSound}
            disabled={!isAudioEnabled}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              isAudioEnabled 
                ? 'bg-red-500 text-white hover:bg-red-600 hover:shadow-md' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            ⏹️ Parar
          </button>
        </div>
      </div>

      {/* Controles Avançados */}
      {isExpanded && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
          {/* Volumes Granulares */}
          <div className="space-y-4">
            <h4 className="text-md font-semibold text-gray-800">Controles de Volume Granular</h4>
            
            {/* Volume de Fundo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Volume de Fundo: {Math.round(backgroundVolume * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={backgroundVolume}
                onChange={(e) => handleBackgroundVolumeChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* Volume de Voz */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Volume de Voz: {Math.round(voiceVolume * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={voiceVolume}
                onChange={(e) => handleVoiceVolumeChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* Volume de Efeitos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Volume de Efeitos: {Math.round(effectsVolume * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={effectsVolume}
                onChange={(e) => handleEffectsVolumeChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Teste de Sons de Interface */}
          <div>
            <h4 className="text-md font-semibold text-gray-800 mb-3">Teste de Sons de Interface</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleTestInterfaceSound('buttonClick')}
                className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm"
              >
                Clique de Botão
              </button>
              <button
                onClick={() => handleTestInterfaceSound('buttonHover')}
                className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm"
              >
                Hover de Botão
              </button>
              <button
                onClick={() => handleTestInterfaceSound('progressComplete')}
                className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm"
              >
                Conclusão
              </button>
              <button
                onClick={() => handleTestInterfaceSound('transition')}
                className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
              >
                Transição
              </button>
            </div>
          </div>

          {/* Teste de Sons de Meditação */}
          <div>
            <h4 className="text-md font-semibold text-gray-800 mb-3">Teste de Sons de Meditação</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleTestMeditationSound('start')}
                className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm"
              >
                Início de Meditação
              </button>
              <button
                onClick={() => handleTestMeditationSound('end')}
                className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm"
              >
                Fim de Meditação
              </button>
            </div>
          </div>

          {/* Informações Técnicas */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="text-md font-semibold text-gray-800 mb-2">Informações Técnicas</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• Frequências harmônicas: 432Hz, 528Hz, 396Hz</p>
              <p>• Filtros de áudio: Lowpass e Highpass para suavização</p>
              <p>• Controle granular de volume por categoria</p>
              <p>• Sincronização com animações de respiração</p>
              <p>• Sons de interface responsivos</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioControls; 