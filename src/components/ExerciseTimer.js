import React, { useState, useEffect } from 'react';
import { ExerciseAnimation } from './ExerciseAnimations';
import ExerciseCompletion from './ExerciseCompletion';
import AudioControls from './AudioControls';
import audioManager from '../utils/audioManager';

export default function ExerciseTimer({ exercise, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(exercise.duration * 60); // Converter para segundos
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showBenefits, setShowBenefits] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  
  // Estados de áudio
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [currentVolume, setCurrentVolume] = useState(0.7);
  const [selectedSound, setSelectedSound] = useState('nature');

  // Estados de performance e feedback
  const [performanceStats, setPerformanceStats] = useState(null);
  const [userFeedback, setUserFeedback] = useState(null);
  const [exerciseQuality, setExerciseQuality] = useState(0);
  const [sessionStartTime, setSessionStartTime] = useState(null);

  const steps = exercise.steps || [
    'Sente-se confortavelmente',
    'Feche os olhos',
    'Respire fundo pelo nariz',
    'Expire devagar pela boca',
    'Repita o processo'
  ];

  // Inicializar AudioManager e monitorar performance
  useEffect(() => {
    audioManager.init();
    
    // Monitorar performance periodicamente
    const performanceInterval = setInterval(() => {
      if (audioManager) {
        setPerformanceStats(audioManager.getPerformanceStats());
      }
    }, 5000); // A cada 5 segundos
    
    // Cleanup ao desmontar componente
    return () => {
      audioManager.stopAllAudio();
      clearInterval(performanceInterval);
    };
  }, []);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
        
        // Avançar para o próximo passo baseado no tempo
        const stepDuration = (exercise.duration * 60) / steps.length;
        const newStep = Math.floor(((exercise.duration * 60) - timeLeft + 1) / stepDuration);
        if (newStep !== currentStep && newStep < steps.length) {
          setCurrentStep(newStep);
          // Tocar som de transição ao mudar de passo
          if (isAudioEnabled) {
            audioManager.playInterfaceSound('transition');
          }
        }
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setShowCompletion(true);
      
      // Tocar som de conclusão
      if (isAudioEnabled) {
        audioManager.playCompletionSound();
        audioManager.stopBackgroundSound();
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete, currentStep, exercise.duration, steps.length, isAudioEnabled]);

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

  function startTimer() {
    // Tocar som de clique
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonClick');
    }
    
    setIsActive(true);
    setShowInstructions(false);
    setSessionStartTime(Date.now());
    
    // Iniciar áudio
    if (isAudioEnabled) {
      audioManager.playBackgroundSound(selectedSound);
      audioManager.playExerciseGuide(exercise.title, exercise.duration);
    }
  }

  // Calcular qualidade do exercício baseado em vários fatores
  const calculateExerciseQuality = () => {
    if (!sessionStartTime) return 0;
    
    const sessionDuration = Date.now() - sessionStartTime;
    const expectedDuration = exercise.duration * 60 * 1000; // em milissegundos
    const completionRate = Math.min(sessionDuration / expectedDuration, 1);
    
    // Fatores que influenciam a qualidade
    let quality = completionRate * 100; // Base: taxa de conclusão
    
    // Bônus por performance de áudio
    if (performanceStats && performanceStats.isInitialized) {
      quality += 10;
    }
    
    // Bônus por feedback positivo do usuário
    if (userFeedback === 'positive') {
      quality += 15;
    } else if (userFeedback === 'neutral') {
      quality += 5;
    }
    
    // Penalidade por interrupções
    const interruptions = Math.max(0, (expectedDuration - sessionDuration) / 1000);
    if (interruptions > 30) { // Mais de 30 segundos de interrupção
      quality -= Math.min(20, interruptions / 10);
    }
    
    return Math.max(0, Math.min(100, quality));
  };

  // Coletar feedback do usuário
  const handleUserFeedback = (feedback) => {
    setUserFeedback(feedback);
    setExerciseQuality(calculateExerciseQuality());
    
    // Salvar feedback no localStorage
    const feedbackData = {
      exerciseId: exercise.id,
      feedback: feedback,
      timestamp: new Date().toISOString(),
      quality: calculateExerciseQuality()
    };
    
    try {
      const existingFeedback = JSON.parse(localStorage.getItem('exerciseFeedback') || '[]');
      existingFeedback.push(feedbackData);
      localStorage.setItem('exerciseFeedback', JSON.stringify(existingFeedback));
    } catch (error) {
      console.warn('Erro ao salvar feedback:', error);
    }
  };

  function pauseTimer() {
    // Tocar som de clique
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonClick');
    }
    
    setIsActive(false);
    
    // Pausar áudio de fundo
    if (isAudioEnabled) {
      audioManager.stopBackgroundSound();
    }
  }

  function resetTimer() {
    // Tocar som de clique
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonClick');
    }
    
    setIsActive(false);
    setTimeLeft(exercise.duration * 60);
    setCurrentStep(0);
    setShowInstructions(true);
    setShowCompletion(false);
    
    // Parar todos os áudios
    if (isAudioEnabled) {
      audioManager.stopAllAudio();
    }
  }

  function showBenefitsHandler() {
    // Tocar som de clique
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonClick');
    }
    
    setShowBenefits(!showBenefits);
  }

  function handleComplete() {
    // Tocar som de conclusão
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('progressComplete');
    }
    
    if (onComplete) {
      onComplete(exercise);
    }
  }

  // Função para tocar som de hover
  const handleButtonHover = () => {
    if (isAudioEnabled) {
      audioManager.playInterfaceSound('buttonHover');
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((exercise.duration * 60 - timeLeft) / (exercise.duration * 60)) * 100;

  // Mostrar tela de conclusão
  if (showCompletion) {
    return (
      <ExerciseCompletion 
        exercise={exercise} 
        onClose={() => {
          setShowCompletion(false);
          onComplete && onComplete();
        }} 
      />
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-sm border border-gray-100">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-4 text-text-primary">
          {exercise.title}
        </h3>
        
        {/* Controles de Áudio */}
        <AudioControls />

        {/* Instruções Iniciais */}
        {showInstructions && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">Antes de começar:</h4>
            <ul className="text-sm text-blue-700 space-y-1 text-left">
              <li>• Encontre um lugar tranquilo</li>
              <li>• Desligue notificações do celular</li>
              <li>• Use fones de ouvido se preferir</li>
              <li>• Configure o áudio conforme sua preferência</li>
              <li>• Não se preocupe se sua mente divagar</li>
            </ul>
            <button
              onClick={() => setShowInstructions(false)}
              onMouseEnter={handleButtonHover}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Entendi, vamos começar!
            </button>
          </div>
        )}
        
        {/* Animação do Exercício */}
        <ExerciseAnimation 
          exercise={exercise} 
          isActive={isActive} 
          currentStep={currentStep} 
        />

        {/* Timer */}
        <div className="mb-6">
          <div className="text-4xl font-bold text-primary mb-2">
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </div>
          <div className="text-sm text-text-secondary">
            Tempo restante
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Current Step */}
        <div className="mb-6">
          <div className="text-lg font-medium text-text-primary mb-2">
            Passo {currentStep + 1} de {steps.length}
          </div>
          <div className="text-text-secondary bg-gray-50 p-3 rounded-lg">
            {steps[currentStep]}
          </div>
        </div>

        {/* Dica do Exercício */}
        {exercise.tips && (
          <div className="mb-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-2">
              <span className="text-yellow-600">💡</span>
              <p className="text-sm text-yellow-800">{exercise.tips}</p>
            </div>
          </div>
        )}

        {/* Benefícios */}
        {exercise.benefits && (
          <div className="mb-6">
            <button
              onClick={showBenefitsHandler}
              onMouseEnter={handleButtonHover}
              className="text-sm text-primary hover:underline"
            >
              {showBenefits ? 'Ocultar' : 'Ver'} benefícios
            </button>
            {showBenefits && (
              <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Benefícios deste exercício:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  {exercise.benefits.map((benefit, idx) => (
                    <li key={idx}>• {benefit}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-3 justify-center">
          {!isActive ? (
            <button
              onClick={startTimer}
              onMouseEnter={handleButtonHover}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors font-medium"
            >
              {timeLeft === exercise.duration * 60 ? 'Iniciar' : 'Continuar'}
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              onMouseEnter={handleButtonHover}
              className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium"
            >
              Pausar
            </button>
          )}
          
          <button
            onClick={resetTimer}
            onMouseEnter={handleButtonHover}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
          >
            Reiniciar
          </button>
        </div>

        {/* Motivação */}
        {isActive && (
          <div className="mt-4 text-center">
            <p className="text-sm text-text-secondary">
              Você está fazendo um ótimo trabalho! 🌟
            </p>
          </div>
        )}

        {/* Feedback e Performance */}
        {showCompletion && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">📊 Feedback da Sessão</h3>
            
            {/* Qualidade do Exercício */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-blue-700">Qualidade da Sessão:</span>
                <span className="text-sm font-medium text-blue-800">{Math.round(exerciseQuality)}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${exerciseQuality}%` }}
                ></div>
              </div>
            </div>

            {/* Feedback do Usuário */}
            <div className="mb-4">
              <p className="text-sm text-blue-700 mb-2">Como você se sentiu com este exercício?</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleUserFeedback('positive')}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    userFeedback === 'positive' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  😊 Ótimo
                </button>
                <button
                  onClick={() => handleUserFeedback('neutral')}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    userFeedback === 'neutral' 
                      ? 'bg-yellow-500 text-white' 
                      : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                  }`}
                >
                  😐 Bom
                </button>
                <button
                  onClick={() => handleUserFeedback('negative')}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    userFeedback === 'negative' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  😕 Regular
                </button>
              </div>
            </div>

            {/* Estatísticas de Performance */}
            {performanceStats && (
              <div className="text-xs text-blue-600">
                <p>🎵 Sistema de áudio: {performanceStats.isInitialized ? 'Ativo' : 'Inativo'}</p>
                <p>📦 Cache: {performanceStats.cacheStats.size}/{performanceStats.cacheStats.maxSize} arquivos</p>
                <p>🔊 Volume: {Math.round(performanceStats.currentVolume * 100)}%</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
} 