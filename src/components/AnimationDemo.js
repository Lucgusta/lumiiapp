import React, { useState } from 'react';
import { 
  BreathingAnimation, 
  MeditationAnimation, 
  MuscleRelaxationAnimation,
  GratitudeAnimation,
  VisualizationAnimation,
  BodyScanAnimation,
  SelfCompassionAnimation
} from './ExerciseAnimations';
import { 
  CircularProgress, 
  LinearProgressWithParticles,
  StreakAnimation,
  BreathingLoader,
  AnimatedCounter
} from './ProgressAnimation';
import AudioControls from './AudioControls';
import VoiceProfileControls from './VoiceProfileControls';
import LocationVoiceControls from './LocationVoiceControls';
import AudioPerformanceMonitor from './AudioPerformanceMonitor';
import audioManager from '../utils/audioManager';

export default function AnimationDemo() {
  const [activeAnimation, setActiveAnimation] = useState('breathing');
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  // Estados de áudio
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [currentVolume, setCurrentVolume] = useState(0.7);
  const [selectedSound, setSelectedSound] = useState('nature');

  const animations = [
    { id: 'breathing', name: 'Respiração', component: BreathingAnimation },
    { id: 'meditation', name: 'Meditação', component: MeditationAnimation },
    { id: 'muscle', name: 'Relaxamento Muscular', component: MuscleRelaxationAnimation },
    { id: 'gratitude', name: 'Gratidão', component: GratitudeAnimation },
    { id: 'visualization', name: 'Visualização', component: VisualizationAnimation },
    { id: 'bodyscan', name: 'Escaneamento Corporal', component: BodyScanAnimation },
    { id: 'compassion', name: 'Auto-Compaixão', component: SelfCompassionAnimation }
  ];

  const getAnimationComponent = () => {
    const animation = animations.find(a => a.id === activeAnimation);
    if (!animation) return null;

    const Component = animation.component;
    return <Component isActive={isActive} />;
  };

  // Handlers de áudio
  const handleSoundChange = (soundId) => {
    setSelectedSound(soundId);
  };

  const handleVolumeChange = (volume) => {
    setCurrentVolume(volume);
  };

  const handleAudioToggle = (enabled) => {
    setIsAudioEnabled(enabled);
  };

  const startProgress = () => {
    // Tocar som de clique
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonClick');
    }
    
    setProgress(0);
    setIsActive(true);
    
    // Iniciar áudio se habilitado
    if (isAudioEnabled) {
      audioManager.playBackgroundSound(selectedSound);
    }
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsActive(false);
          
          // Tocar som de conclusão
          if (isAudioEnabled) {
            audioManager.playCompletionSound();
            audioManager.stopBackgroundSound();
          }
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleAnimationChange = (animationId) => {
    // Tocar som de clique
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonClick');
    }
    
    setActiveAnimation(animationId);
    setIsActive(false);
  };

  const handleButtonHover = () => {
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonHover');
    }
  };

  const handleTestInterfaceSound = (soundType) => {
    audioManager.playInterfaceSound(soundType);
  };

  const handleTestMeditationSound = (type) => {
    audioManager.playMeditationSound(type);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-text-primary mb-8 text-center">
          Demonstração de Animações e Áudio
        </h1>

        {/* Controles */}
        <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4">Controles</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {animations.map((animation) => (
              <button
                key={animation.id}
                onClick={() => handleAnimationChange(animation.id)}
                onMouseEnter={handleButtonHover}
                className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                  activeAnimation === animation.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {animation.name}
              </button>
            ))}
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={startProgress}
              onMouseEnter={handleButtonHover}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              Iniciar Progresso
            </button>
            <button
              onClick={() => setIsActive(!isActive)}
              onMouseEnter={handleButtonHover}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              {isActive ? 'Parar' : 'Iniciar'} Animação
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
            <div 
              className="bg-gradient-to-r from-green-400 to-blue-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="text-center text-sm text-gray-600">
            Progresso: {progress}%
          </div>
        </div>

        {/* Demonstração de Áudio */}
        <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4">🔊 Demonstração de Áudio</h2>
          
          <AudioControls />

          {/* Controles de Voz Aprimorada com IA */}
          <VoiceProfileControls />

          {/* Controles de Localização e Sotaque */}
          <LocationVoiceControls />

          {/* Monitor de Performance */}
          <AudioPerformanceMonitor />

          {/* Teste de Sons de Interface */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Teste de Sons de Interface</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <button
                onClick={() => handleTestInterfaceSound('buttonClick')}
                onMouseEnter={handleButtonHover}
                className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm"
              >
                Clique de Botão
              </button>
              <button
                onClick={() => handleTestInterfaceSound('buttonHover')}
                onMouseEnter={handleButtonHover}
                className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm"
              >
                Hover de Botão
              </button>
              <button
                onClick={() => handleTestInterfaceSound('progressComplete')}
                onMouseEnter={handleButtonHover}
                className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm"
              >
                Conclusão
              </button>
              <button
                onClick={() => handleTestInterfaceSound('transition')}
                onMouseEnter={handleButtonHover}
                className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
              >
                Transição
              </button>
            </div>
          </div>

          {/* Teste de Sons de Meditação */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Teste de Sons de Meditação</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleTestMeditationSound('start')}
                onMouseEnter={handleButtonHover}
                className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm"
              >
                Início de Meditação
              </button>
              <button
                onClick={() => handleTestMeditationSound('end')}
                onMouseEnter={handleButtonHover}
                className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm"
              >
                Fim de Meditação
              </button>
            </div>
          </div>
        </div>

        {/* Área de Demonstração */}
        <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4">Área de Demonstração</h2>
          
          <div className="bg-gray-50 rounded-lg p-8 min-h-64 flex items-center justify-center">
            {getAnimationComponent()}
          </div>
        </div>

        {/* Animações de Progresso */}
        <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4">Animações de Progresso</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Progresso Circular</h3>
              <CircularProgress progress={progress} />
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Progresso Linear</h3>
              <LinearProgressWithParticles progress={progress} />
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Contador Animado</h3>
              <AnimatedCounter value={progress} />
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Loader de Respiração</h3>
              <BreathingLoader isActive={isActive} />
            </div>
          </div>
        </div>

        {/* Sobre as Animações e Áudio */}
        <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Sobre as Animações e Áudio</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Animações Disponíveis</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <strong>Respiração:</strong> Sincronizada com sons de respiração</li>
                <li>• <strong>Meditação:</strong> Com fases e sons harmônicos</li>
                <li>• <strong>Relaxamento Muscular:</strong> Progressivo por grupos</li>
                <li>• <strong>Gratidão:</strong> Animações suaves e positivas</li>
                <li>• <strong>Visualização:</strong> Elementos flutuantes</li>
                <li>• <strong>Escaneamento Corporal:</strong> Foco por partes</li>
                <li>• <strong>Auto-Compaixão:</strong> Animações acolhedoras</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Recursos de Áudio</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <strong>Sons de Fundo:</strong> Natureza, chuva, ondas, floresta</li>
                <li>• <strong>Guias Auditivos:</strong> Instruções por exercício</li>
                <li>• <strong>Sons de Respiração:</strong> Sincronizados com animações</li>
                <li>• <strong>Sons de Interface:</strong> Cliques, hover, transições</li>
                <li>• <strong>Sons de Meditação:</strong> Frequências harmônicas</li>
                <li>• <strong>Controle Granular:</strong> Volume por categoria</li>
                <li>• <strong>Filtros de Áudio:</strong> Suavização natural</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 