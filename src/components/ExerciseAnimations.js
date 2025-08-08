import React, { useState, useEffect } from 'react';
import audioManager from '../utils/audioManager';

// Componente de animação de respiração
export function BreathingAnimation({ isActive, phase = 'inhale', breathingType = '4-7-8' }) {
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(0.7);
  const [breathingCycle, setBreathingCycle] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    let inhaleDuration = 4;
    let holdDuration = 7;
    let exhaleDuration = 8;

    // Ajustar durações baseado no tipo de respiração
    if (breathingType === 'quadrada') {
      inhaleDuration = 4;
      holdDuration = 4;
      exhaleDuration = 4;
    }

    const totalCycleDuration = inhaleDuration + holdDuration + exhaleDuration;
    let currentTime = 0;

    const interval = setInterval(() => {
      currentTime = (currentTime + 0.1) % totalCycleDuration;
      
      if (currentTime < inhaleDuration) {
        // Fase de inspiração
        setScale(prev => Math.min(prev + 0.02, 1.3));
        setOpacity(prev => Math.min(prev + 0.01, 1));
        if (Math.floor(currentTime) !== Math.floor((currentTime - 0.1 + totalCycleDuration) % totalCycleDuration)) {
          audioManager.playBreathingSound(breathingType, true);
        }
      } else if (currentTime < inhaleDuration + holdDuration) {
        // Fase de retenção
        setScale(prev => 1.3);
        setOpacity(prev => 1);
      } else {
        // Fase de expiração
        setScale(prev => Math.max(prev - 0.02, 0.8));
        setOpacity(prev => Math.max(prev - 0.01, 0.4));
        if (Math.floor(currentTime) !== Math.floor((currentTime - 0.1 + totalCycleDuration) % totalCycleDuration)) {
          audioManager.playBreathingSound(breathingType, false);
        }
      }

      // Atualizar ciclo de respiração
      if (currentTime < 0.1) {
        setBreathingCycle(prev => prev + 1);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, breathingType]);

  return (
    <div className="flex justify-center items-center h-32 mb-6">
      <div
        className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
        style={{
          transform: `scale(${scale})`,
          opacity: opacity,
          transition: 'transform 0.1s ease-in-out, opacity 0.1s ease-in-out'
        }}
      >
        {phase === 'inhale' ? 'INSPIRE' : 'EXPIRE'}
      </div>
    </div>
  );
}

// Componente de animação de meditação melhorado com instruções completas
export function MeditationAnimation({ isActive, meditationType = 'mindfulness' }) {
  const [rotation, setRotation] = useState(0);
  const [pulse, setPulse] = useState(1);
  const [meditationPhase, setMeditationPhase] = useState('start');
  const [instructionText, setInstructionText] = useState('');

  useEffect(() => {
    if (!isActive) return;

    // Tocar som de início de meditação
    audioManager.playMeditationSound('start');

    // Iniciar guia auditivo para meditação
    const exerciseTitle = meditationType === 'mindfulness' ? 'Meditação Mindfulness' : 'Meditação Guiada';
    audioManager.playExerciseGuide(exerciseTitle, 5); // 5 minutos de duração

    const rotationInterval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360);
    }, 50);

    const pulseInterval = setInterval(() => {
      setPulse(prev => prev === 1 ? 1.1 : 1);
    }, 2000);

    // Simular fases da meditação com instruções
    const phaseInterval = setInterval(() => {
      setMeditationPhase(prev => {
        let newPhase;
        if (prev === 'start') {
          newPhase = 'focus';
          setInstructionText('Foque na sua respiração natural. Observe como o ar entra e sai dos seus pulmões.');
        } else if (prev === 'focus') {
          newPhase = 'deep';
          setInstructionText('Deixe os pensamentos passarem como nuvens. Não se julgue por se distrair.');
        } else if (prev === 'deep') {
          newPhase = 'return';
          setInstructionText('Mantenha-se presente no momento atual. Sinta a paz interior.');
        } else {
          newPhase = 'start';
          setInstructionText('Bem-vindo à meditação. Encontre uma posição confortável e relaxe.');
        }
        return newPhase;
      });
    }, 15000); // 15 segundos por fase

    // Instrução inicial
    setInstructionText('Bem-vindo à meditação. Encontre uma posição confortável e relaxe.');

    return () => {
      clearInterval(rotationInterval);
      clearInterval(pulseInterval);
      clearInterval(phaseInterval);
      // Tocar som de fim de meditação
      audioManager.playMeditationSound('end');
    };
  }, [isActive, meditationType]);

  return (
    <div className="flex flex-col justify-center items-center h-48 mb-6">
      <div className="relative mb-4">
        {/* Círculo externo rotativo */}
        <div
          className="absolute w-32 h-32 border-4 border-blue-200 rounded-full"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 0.05s linear'
          }}
        />
        
        {/* Círculo interno pulsante */}
        <div
          className="w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg"
          style={{
            transform: `scale(${pulse})`,
            transition: 'transform 2s ease-in-out'
          }}
        >
          {meditationPhase === 'start' && 'INÍCIO'}
          {meditationPhase === 'focus' && 'FOCO'}
          {meditationPhase === 'deep' && 'PROFUNDO'}
          {meditationPhase === 'return' && 'RETORNO'}
        </div>
        
        {/* Partículas flutuantes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-60"
              style={{
                left: `${20 + (i * 15)}%`,
                top: `${30 + (i * 10)}%`,
                animation: `float ${3 + i * 0.5}s ease-in-out infinite`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Instruções de meditação */}
      {instructionText && (
        <div className="text-center max-w-md">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 shadow-sm">
            <p className="text-sm text-blue-800 leading-relaxed">
              {instructionText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Componente de animação de relaxamento muscular
export function MuscleRelaxationAnimation({ isActive, currentMuscle = 0 }) {
  const muscles = ['Pés', 'Pernas', 'Abdômen', 'Braços', 'Ombros', 'Rosto'];
  const [tension, setTension] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTension(prev => !prev);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex justify-center items-center h-32 mb-6">
      <div className="text-center">
        <div
          className={`w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg mb-2 ${
            tension ? 'animate-pulse' : 'animate-bounce-gentle'
          }`}
        >
          💪
        </div>
        <div className="text-sm font-medium text-text-primary">
          {muscles[currentMuscle]}
        </div>
        <div className="text-xs text-text-secondary">
          {tension ? 'TENSE' : 'RELAXE'}
        </div>
      </div>
    </div>
  );
}

// Componente de animação de gratidão
export function GratitudeAnimation({ isActive }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * 100,
          delay: Math.random() * 2
        }
      ].slice(-5)); // Manter apenas 5 corações
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex justify-center items-center h-32 mb-6 relative overflow-hidden">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg animate-heartbeat">
          🙏
        </div>
      </div>
      
      {/* Corações flutuantes */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-2xl animate-float"
          style={{
            left: `${heart.x}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: '3s'
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}

// Componente de animação de visualização
export function VisualizationAnimation({ isActive }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setParticles(prev => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * 100,
          y: Math.random() * 100,
          color: ['bg-yellow-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400'][Math.floor(Math.random() * 4)]
        }
      ].slice(-8)); // Manter apenas 8 partículas
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex justify-center items-center h-32 mb-6 relative overflow-hidden">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg animate-pulse-glow">
          🌈
        </div>
      </div>
      
      {/* Partículas flutuantes */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className={`absolute w-2 h-2 rounded-full animate-float ${particle.color}`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDuration: '4s'
          }}
        />
      ))}
    </div>
  );
}

// Componente de animação de escaneamento corporal
export function BodyScanAnimation({ isActive, currentPart = 0 }) {
  const bodyParts = ['Pés', 'Pernas', 'Tronco', 'Braços', 'Pescoço', 'Cabeça'];
  const [scan, setScan] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setScan(prev => !prev);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex justify-center items-center h-32 mb-6">
      <div className="text-center">
        <div
          className={`w-20 h-20 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg mb-2 ${
            scan ? 'animate-pulse-glow' : 'animate-bounce-gentle'
          }`}
        >
          👁️
        </div>
        <div className="text-sm font-medium text-text-primary">
          {bodyParts[currentPart]}
        </div>
        <div className="text-xs text-text-secondary">
          {scan ? 'ESCANEANDO' : 'OBSERVANDO'}
        </div>
      </div>
    </div>
  );
}

// Componente de animação de auto-compaixão
export function SelfCompassionAnimation({ isActive }) {
  const [hug, setHug] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setHug(prev => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex justify-center items-center h-32 mb-6">
      <div className="text-center">
        <div
          className={`w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg ${
            hug ? 'animate-heartbeat' : 'animate-bounce-gentle'
          }`}
        >
          🤗
        </div>
        <div className="text-sm font-medium text-text-primary mt-2">
          {hug ? 'Auto-abraço' : 'Compaixão'}
        </div>
      </div>
    </div>
  );
}

// Componente principal que escolhe a animação baseada no tipo de exercício
export function ExerciseAnimation({ exercise, isActive, currentStep = 0 }) {
  const getAnimationComponent = () => {
    const category = exercise.category?.toLowerCase();
    
    if (category?.includes('respiração')) {
      const breathingType = exercise.title?.toLowerCase().includes('quadrada') ? 'quadrada' : '4-7-8';
      return <BreathingAnimation isActive={isActive} breathingType={breathingType} />;
    }
    
    if (category?.includes('meditação')) {
      return <MeditationAnimation isActive={isActive} />;
    }
    
    if (category?.includes('relaxamento')) {
      return <MuscleRelaxationAnimation isActive={isActive} currentMuscle={currentStep} />;
    }
    
    if (category?.includes('emocional') && exercise.title?.toLowerCase().includes('gratidão')) {
      return <GratitudeAnimation isActive={isActive} />;
    }
    
    if (category?.includes('emocional') && exercise.title?.toLowerCase().includes('visualização')) {
      return <VisualizationAnimation isActive={isActive} />;
    }
    
    if (category?.includes('consciência')) {
      return <BodyScanAnimation isActive={isActive} currentPart={currentStep} />;
    }
    
    if (exercise.title?.toLowerCase().includes('compaixão')) {
      return <SelfCompassionAnimation isActive={isActive} />;
    }
    
    // Animação padrão
    return (
      <div className="flex justify-center items-center h-32 mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg animate-pulse-glow">
          {exercise.icon || '🧘'}
        </div>
      </div>
    );
  };

  return getAnimationComponent();
} 