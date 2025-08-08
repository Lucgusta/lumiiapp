import React, { useEffect, useState } from 'react';
import { getStorageData } from '../utils/storage';

const MOOD_BRIGHTNESS = [1.3, 1, 0.7]; // Feliz, Neutro, Triste
const PROGRESS_LEVELS = [0.8, 1, 1.2, 1.4, 1.6]; // Baseado no uso do app

export default function AvatarStatus({ size = 'medium', mood }) {
  const [brightness, setBrightness] = useState(1);
  const [scale, setScale] = useState(1);
  const [animation, setAnimation] = useState('');

  useEffect(() => {
    // Carregar dados do storage
    const data = getStorageData();
    
    // Calcular humor médio - usar prop mood se fornecida, senão calcular
    let averageMood = mood;
    if (averageMood === undefined && data.entries.length > 0) {
      averageMood = data.averageMood;
    }
    
    if (averageMood >= 2.5) {
      setBrightness(MOOD_BRIGHTNESS[0]); // Feliz
    } else if (averageMood >= 1.5) {
      setBrightness(MOOD_BRIGHTNESS[1]); // Neutro
    } else {
      setBrightness(MOOD_BRIGHTNESS[2]); // Triste
    }

    // Calcular progresso baseado no uso
    const progressLevel = Math.min(Math.floor(data.entries.length / 5), 4);
    setScale(PROGRESS_LEVELS[progressLevel] || 1);

    // Definir animação baseada no humor
    if (data.averageMood >= 2.5) {
      setAnimation('animate-bounce-gentle');
    } else if (data.averageMood >= 1.5) {
      setAnimation('animate-float');
    } else {
      setAnimation('animate-pulse-glow');
    }
  }, []);

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32'
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`${sizeClasses[size]} ${animation} transition-all duration-500`}>
        <img
          src="/lumii-mascote.svg"
          alt="Lumii"
          className="w-full h-full drop-shadow-lg"
          style={{ 
            filter: `brightness(${brightness})`,
            transform: `scale(${scale})`
          }}
        />
      </div>
      <div className="mt-2 text-center">
        <span className="text-xs text-accent font-medium">Lumii</span>
        <div className="text-xs text-text-secondary mt-1">
          {brightness > 1.2 ? 'Muito feliz!' : 
           brightness > 1 ? 'Feliz' : 
           brightness > 0.8 ? 'Neutro' : 'Precisa de carinho'}
        </div>
      </div>
    </div>
  );
} 