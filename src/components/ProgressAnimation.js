import React, { useState, useEffect } from 'react';

// Animação de progresso circular
export function CircularProgress({ progress, size = 120, strokeWidth = 8, color = 'primary' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const getColorClass = () => {
    switch (color) {
      case 'primary': return 'stroke-primary';
      case 'success': return 'stroke-green-500';
      case 'warning': return 'stroke-yellow-500';
      case 'danger': return 'stroke-red-500';
      default: return 'stroke-primary';
    }
  };

  return (
    <div className="relative inline-block">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Círculo de fundo */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200"
        />
        
        {/* Círculo de progresso */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className={`${getColorClass()} transition-all duration-1000 ease-out`}
          strokeLinecap="round"
        />
      </svg>
      
      {/* Texto central */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-text-primary">
            {Math.round(progress)}%
          </div>
          <div className="text-xs text-text-secondary">
            Concluído
          </div>
        </div>
      </div>
    </div>
  );
}

// Animação de progresso linear com partículas
export function LinearProgressWithParticles({ progress, height = 8, showParticles = true }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!showParticles) return;

    const interval = setInterval(() => {
      setParticles(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * progress,
          delay: Math.random() * 2
        }
      ].slice(-5));
    }, 800);

    return () => clearInterval(interval);
  }, [progress, showParticles]);

  return (
    <div className="relative">
      {/* Barra de progresso */}
      <div 
        className="bg-gray-200 rounded-full overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <div 
          className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-1000 ease-out relative"
          style={{ width: `${progress}%` }}
        >
          {/* Partículas flutuantes */}
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${particle.x}%`,
                top: '50%',
                transform: 'translateY(-50%)',
                animationDelay: `${particle.delay}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Animação de conquista desbloqueada
export function AchievementUnlock({ achievement, onClose }) {
  const [show, setShow] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    setShow(true);
    
    // Criar efeito de brilhos
    const sparkleInterval = setInterval(() => {
      setSparkles(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2
        }
      ].slice(-10));
    }, 200);

    const hideTimeout = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 500);
    }, 3000);

    return () => {
      clearInterval(sparkleInterval);
      clearTimeout(hideTimeout);
    };
  }, [onClose]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg p-6 shadow-xl max-w-sm w-full text-center relative overflow-hidden">
        {/* Brilhos */}
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`
            }}
          />
        ))}

        {/* Conteúdo */}
        <div className="relative z-10">
          <div className="text-6xl mb-4 animate-bounce-gentle">
            🏆
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2">
            Conquista Desbloqueada!
          </h3>
          
          <p className="text-white font-medium mb-4">
            {achievement.title}
          </p>
          
          <p className="text-yellow-100 text-sm">
            {achievement.description}
          </p>
        </div>
      </div>
    </div>
  );
}

// Animação de streak (sequência de dias)
export function StreakAnimation({ days, maxDays = 7 }) {
  const [animateStreak, setAnimateStreak] = useState(false);

  useEffect(() => {
    setAnimateStreak(true);
    const timer = setTimeout(() => setAnimateStreak(false), 1000);
    return () => clearTimeout(timer);
  }, [days]);

  return (
    <div className="flex items-center gap-2">
      <span className="text-lg font-bold text-primary">
        {days} dias
      </span>
      
      <div className="flex gap-1">
        {Array.from({ length: maxDays }, (_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i < days 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                : 'bg-gray-300'
            } ${
              animateStreak && i < days ? 'animate-pulse-glow' : ''
            }`}
          />
        ))}
      </div>
      
      {days > 0 && (
        <span className="text-sm text-text-secondary">
          {days === 1 ? 'dia seguido' : 'dias seguidos'}
        </span>
      )}
    </div>
  );
}

// Animação de loading com respiração
export function BreathingLoader({ size = 60, color = 'primary' }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setScale(prev => prev === 1 ? 1.2 : 1);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const getColorClass = () => {
    switch (color) {
      case 'primary': return 'bg-primary';
      case 'success': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      default: return 'bg-primary';
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div
        className={`${getColorClass()} rounded-full transition-all duration-1500 ease-in-out`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          transform: `scale(${scale})`
        }}
      />
    </div>
  );
}

// Animação de contador crescente
export function AnimatedCounter({ value, duration = 1000, prefix = '', suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const startValue = 0;
    const endValue = value;
    const startTime = Date.now();

    const timer = setInterval(() => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = Math.floor(startValue + (endValue - startValue) * progress);
      setDisplayValue(currentValue);

      if (progress >= 1) {
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <span className="font-bold text-primary">
      {prefix}{displayValue}{suffix}
    </span>
  );
} 