import React from 'react';
import { useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'Início', icon: '🏠', path: '/' },
  { label: 'Diário', icon: '📔', path: '/diario' },
  { label: 'Exercícios', icon: '🧘', path: '/exercicios' },
  { label: 'Apoio', icon: '💬', path: '/apoio' },
  { label: 'Dicas', icon: '💡', path: '/dicas' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-surface border-t border-gray-200 flex justify-around py-2 z-10">
      {navItems.map((item) => (
        <button
          key={item.path}
          className="flex flex-col items-center text-primary hover:text-accent focus:outline-none"
          onClick={() => navigate(item.path)}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-xs mt-1">{item.label}</span>
        </button>
      ))}
    </nav>
  );
} 