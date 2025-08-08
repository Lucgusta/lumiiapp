import React from 'react';

export default function ExerciseCard({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-surface rounded-lg shadow hover:shadow-lg transition cursor-pointer">
      <span className="text-2xl">{icon}</span>
      <span className="font-medium text-text-primary">{title}</span>
    </div>
  );
} 