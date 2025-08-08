import React from 'react';

interface AvatarStatusProps {
  mood: number;
  size?: string;
}

export default function AvatarStatus({ mood, size = "w-24" }: AvatarStatusProps) {
  // Determinar a expressão do Lumii baseada no humor
  const getLumiiExpression = () => {
    if (mood >= 2.5) {
      return {
        emoji: "😊",
        color: "text-green-500",
        animation: "animate-bounce-gentle",
        message: "Lumii está muito feliz!"
      };
    } else if (mood >= 1.5) {
      return {
        emoji: "😐",
        color: "text-yellow-500",
        animation: "animate-float",
        message: "Lumii está tranquilo"
      };
    } else {
      return {
        emoji: "😔",
        color: "text-blue-500",
        animation: "animate-pulse-glow",
        message: "Lumii está aqui para te apoiar"
      };
    }
  };

  const expression = getLumiiExpression();

  return (
    <div className="text-center">
      <div className={`${size} mx-auto mb-2 ${expression.animation}`}>
        <img 
          src="/lumii-mascote.svg" 
          alt="Lumii" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className={`text-4xl ${expression.color} mb-2 ${expression.animation}`}>
        {expression.emoji}
      </div>
      <p className="text-sm text-gray-600 font-medium">
        {expression.message}
      </p>
    </div>
  );
} 