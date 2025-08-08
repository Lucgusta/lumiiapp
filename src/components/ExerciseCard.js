import React from 'react';
import { LinearProgressWithParticles } from './ProgressAnimation';

export default function ExerciseCard({ exercise, isCompleted, onClick }) {
  const difficultyColors = {
    'Fácil': 'text-green-600 bg-green-50',
    'Médio': 'text-yellow-600 bg-yellow-50',
    'Difícil': 'text-red-600 bg-red-50'
  };

  return (
    <div 
      className={`bg-surface rounded-lg p-6 shadow-sm border border-gray-100 cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02] ${
        isCompleted ? 'ring-2 ring-green-500' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl">{exercise.icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-text-primary">{exercise.title}</h3>
            {isCompleted && (
              <span className="text-green-500 text-sm">✓ Concluído</span>
            )}
          </div>
          
          <p className="text-text-secondary mb-3">{exercise.description}</p>
          
          {/* Benefícios */}
          {exercise.benefits && (
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {exercise.benefits.slice(0, 2).map((benefit, idx) => (
                  <span key={idx} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    {benefit}
                  </span>
                ))}
                {exercise.benefits.length > 2 && (
                  <span className="text-xs text-text-secondary">
                    +{exercise.benefits.length - 2} mais
                  </span>
                )}
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1">
                <span>⏱️</span>
                <span>{exercise.duration} min</span>
              </span>
              <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
                {exercise.category}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs ${difficultyColors[exercise.difficulty]}`}>
                {exercise.difficulty}
              </span>
            </div>
            <div className="text-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          {/* Barra de progresso animada */}
          {isCompleted && (
            <div className="mt-3">
              <LinearProgressWithParticles progress={100} height={4} showParticles={true} />
              <div className="text-xs text-green-600 mt-1 text-center">
                ✓ Exercício concluído com sucesso!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 