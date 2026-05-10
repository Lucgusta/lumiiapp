import React, { useState } from 'react';
import NotificationBell from './NotificationBell';
import SettingsModal from './SettingsModal';
import UserProfile from './UserProfile';
import { useTheme } from '../contexts/ThemeContext';

export default function Header({ title }) {
  const { getThemeClasses } = useTheme();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const themeClasses = getThemeClasses();

  return (
    <>
      <header className={`${themeClasses.surface} ${themeClasses.divider} border-b px-4 py-3 shadow-md rounded-b-2xl transition-all duration-200`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between flex-wrap gap-2 sm:gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="/lumii-mascote.svg" 
              alt="Lumii" 
              className="w-8 h-8 drop-shadow-sm" 
            />
            <h1 className={`text-xl font-bold tracking-tight ${themeClasses.text.includes('text-blue') ? 'text-blue-600' : 'text-purple-600'} drop-shadow-sm`}>{title}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <NotificationBell />
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className={`p-2 ${themeClasses.text} hover:opacity-75 transition-colors`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <UserProfile />
          </div>
        </div>
      </header>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </>
  );
} 