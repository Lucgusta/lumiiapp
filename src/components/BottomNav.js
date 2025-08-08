import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const NAV_ITEMS = [
  { path: '/', icon: '🏠', label: 'Início' },
  { path: '/diario', icon: '📝', label: 'Diário' },
  { path: '/exercicios', icon: '🧘', label: 'Exercícios' },
  { path: '/apoio', icon: '💙', label: 'Apoio' },
  { path: '/dicas', icon: '💡', label: 'Dicas' }
];

export default function BottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  const { getThemeClasses } = useTheme();
  
  const themeClasses = getThemeClasses();

  function hasActivity(path) {
    if (!user?.stats) return false;
    
    if (path === '/') {
      return user.stats.totalEntries > 0;
    } else if (path === '/diario') {
      return user.stats.totalEntries > 0;
    } else if (path === '/exercicios') {
      return user.stats.totalExercises > 0;
    }
    return false;
  }

  return (
    <nav className={`${themeClasses.surface} ${themeClasses.divider} border-t px-4 py-2`}>
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-around">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const hasContent = hasActivity(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? `${themeClasses.primary.split(' ')[0].replace('bg-', 'text-')} bg-opacity-10`
                    : `${themeClasses.textSecondary} hover:${themeClasses.text} hover:bg-opacity-50`
                }`}
              >
                <div className="relative">
                  <span className="text-xl">{item.icon}</span>
                  {hasContent && !isActive && (
                    <span className={`absolute -top-1 -right-1 w-2 h-2 ${themeClasses.accent.split(' ')[0]} rounded-full`}></span>
                  )}
                </div>
                <span className="text-xs mt-1 font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
} 