import React, { useState, useEffect } from 'react';
import audioManager from '../utils/audioManager';

export default function ExerciseCompletion({ exercise, onClose }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setShowConfetti(true);
    
    // Tocar som de celebração
    audioManager.playCompletionSound();
    
    // Criar partículas de confete
    const confettiInterval = setInterval(() => {
      setParticles(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * 100,
          y: -10,
          color: ['bg-yellow-400', 'bg-blue-400', 'bg-green-400', 'bg-pink-400', 'bg-purple-400'][Math.floor(Math.random() * 5)],
          rotation: Math.random() * 360,
          speed: 2 + Math.random() * 3
        }
      ].slice(-20)); // Manter apenas 20 partículas
    }, 100);

    // Limpar confete após 3 segundos
    const cleanupTimeout = setTimeout(() => {
      setShowConfetti(false);
      setParticles([]);
    }, 3000);

    return () => {
      clearInterval(confettiInterval);
      clearTimeout(cleanupTimeout);
    };
  }, []);

  const getCompletionMessage = () => {
    const messages = [
      "Parabéns! Você completou o exercício! 🎉",
      "Excelente trabalho! Sua mente agradece! 🌟",
      "Você está cuidando muito bem de si mesmo! 💙",
      "Mais um passo na sua jornada de bem-estar! ✨",
      "Incrível! Você está se tornando mais forte! 💪"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const getMotivationalTip = () => {
    const tips = [
      "Continue praticando regularmente para melhores resultados",
      "Lembre-se: pequenos passos levam a grandes mudanças",
      "Cada exercício é um presente que você dá a si mesmo",
      "A consistência é mais importante que a perfeição",
      "Você está construindo uma base sólida para sua saúde mental"
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-xl max-w-md w-full p-6 relative overflow-hidden">
        {/* Confete animado */}
        {showConfetti && particles.map(particle => (
          <div
            key={particle.id}
            className={`absolute w-2 h-2 ${particle.color} rounded-sm animate-bounce`}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              transform: `rotate(${particle.rotation}deg)`,
              animationDuration: `${particle.speed}s`
            }}
          />
        ))}

        {/* Conteúdo principal */}
        <div className="text-center relative z-10">
          {/* Ícone de celebração */}
          <div className="mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-4xl mx-auto animate-bounce-gentle">
              🎉
            </div>
          </div>

          {/* Título */}
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Exercício Concluído!
          </h2>

          {/* Nome do exercício */}
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-primary">
              {exercise.title}
            </h3>
            <p className="text-sm text-text-secondary">
              {exercise.duration} minutos • {exercise.category}
            </p>
          </div>

          {/* Mensagem de parabéns */}
          <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-800 font-medium">
              {getCompletionMessage()}
            </p>
          </div>

          {/* Dica motivacional */}
          <div className="mb-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-2">
              <span className="text-blue-600">💡</span>
              <p className="text-sm text-blue-800 text-left">
                {getMotivationalTip()}
              </p>
            </div>
          </div>

          {/* Benefícios alcançados */}
          {exercise.benefits && (
            <div className="mb-6">
              <h4 className="font-semibold text-text-primary mb-2">
                Benefícios que você está cultivando:
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {exercise.benefits.slice(0, 3).map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="text-green-500">✓</span>
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Estatísticas */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-lg font-bold text-primary">
                {exercise.duration}min
              </div>
              <div className="text-xs text-text-secondary">
                Tempo dedicado
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-lg font-bold text-primary">
                {exercise.steps?.length || 0}
              </div>
              <div className="text-xs text-text-secondary">
                Passos completados
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-primary-dark transition-colors font-medium"
            >
              Continuar
            </button>
            <button
              onClick={() => {
                onClose();
                // Aqui você pode adicionar lógica para repetir o exercício
              }}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
            >
              Repetir
            </button>
          </div>

          {/* Mensagem final */}
          <div className="mt-4 text-center">
            <p className="text-xs text-text-secondary">
              Continue sua jornada de autocuidado! 🌱
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 