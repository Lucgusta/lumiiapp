import React, { useState, useEffect } from 'react';

export default function PageTransition({ children, isVisible = true }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300); // Tempo da animação de saída
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-all duration-300 ease-in-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-4'
      }`}
    >
      {children}
    </div>
  );
}

// Componente de transição com fade
export function FadeTransition({ children, isVisible = true, duration = 300 }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration]);

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-opacity duration-${duration} ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

// Componente de transição com slide
export function SlideTransition({ children, isVisible = true, direction = 'up' }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const getTransformClass = () => {
    switch (direction) {
      case 'up':
        return isVisible ? 'translate-y-0' : 'translate-y-full';
      case 'down':
        return isVisible ? 'translate-y-0' : '-translate-y-full';
      case 'left':
        return isVisible ? 'translate-x-0' : 'translate-x-full';
      case 'right':
        return isVisible ? 'translate-x-0' : '-translate-x-full';
      default:
        return isVisible ? 'translate-y-0' : 'translate-y-full';
    }
  };

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-transform duration-300 ease-in-out ${getTransformClass()}`}
    >
      {children}
    </div>
  );
}

// Componente de transição com escala
export function ScaleTransition({ children, isVisible = true, scale = 0.95 }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-all duration-300 ease-out ${
        isVisible 
          ? 'opacity-100 scale-100' 
          : `opacity-0 scale-${Math.round(scale * 100)}`
      }`}
    >
      {children}
    </div>
  );
}

// Componente de transição com rotação
export function RotateTransition({ children, isVisible = true, angle = 5 }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-all duration-300 ease-in-out ${
        isVisible 
          ? 'opacity-100 rotate-0' 
          : `opacity-0 rotate-${angle}`
      }`}
    >
      {children}
    </div>
  );
}

// Componente de transição com bounce
export function BounceTransition({ children, isVisible = true }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 500); // Tempo maior para a animação de bounce
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-all duration-500 ease-out ${
        isVisible 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-75 translate-y-8'
      }`}
    >
      {children}
    </div>
  );
}

// Componente de transição com flip
export function FlipTransition({ children, isVisible = true }) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div
      className={`transition-all duration-400 ease-in-out ${
        isVisible 
          ? 'opacity-100 rotateY-0' 
          : 'opacity-0 rotateY-90'
      }`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {children}
    </div>
  );
} 