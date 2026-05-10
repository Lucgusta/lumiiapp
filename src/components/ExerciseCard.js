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
      className={`bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-800 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.03] ${
        isCompleted ? 'ring-2 ring-green-500' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl drop-shadow-sm">{exercise.icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 tracking-tight">{exercise.title}</h3>
            {isCompleted && (
              <span className="text-green-500 text-sm">✓ Concluído</span>
            )}
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-3">{exercise.description}</p>
          {/* Benefícios */}
          {exercise.benefits && (
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {exercise.benefits.slice(0, 2).map((benefit, idx) => (
                  <span key={idx} className="text-xs bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-200 px-2 py-1 rounded-full">
                    {benefit}
                  </span>
                ))}
                {exercise.benefits.length > 2 && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    +{exercise.benefits.length - 2} mais
                  </span>
                )}
              </div>
            </div>
          )}
          <div className="flex items-center justify-between flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <span>⏱️</span>
              <span>{exercise.duration} min</span>
            </span>
            <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded-full text-xs">
              {exercise.category}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs ${difficultyColors[exercise.difficulty]}`}>{exercise.difficulty}</span>
            <span className="text-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          {/* Barra de progresso animada */}
          {isCompleted && (
            <div className="mt-3">
              <LinearProgressWithParticles progress={100} height={4} showParticles={true} />
              <div className="text-xs text-green-600 mt-1 text-center">✓ Exercício concluído com sucesso!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 