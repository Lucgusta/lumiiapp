import React from 'react';

interface MoodTrackerProps {
  onMoodSelect?: (mood: number) => void;
}

export default function MoodTracker({ onMoodSelect }: MoodTrackerProps) {
  const handleMoodClick = (mood: number) => {
    if (onMoodSelect) {
      onMoodSelect(mood);
    }
  };

  return (
    <div className="flex gap-3 justify-center mt-2">
      <span 
        className="text-3xl cursor-pointer hover:scale-110 transition-transform duration-200"
        onClick={() => handleMoodClick(3)}
        title="Muito feliz"
      >
        😊
      </span>
      <span 
        className="text-3xl cursor-pointer hover:scale-110 transition-transform duration-200"
        onClick={() => handleMoodClick(2)}
        title="Normal"
      >
        😐
      </span>
      <span 
        className="text-3xl cursor-pointer hover:scale-110 transition-transform duration-200"
        onClick={() => handleMoodClick(1)}
        title="Triste"
      >
        😔
      </span>
    </div>
  );
} 