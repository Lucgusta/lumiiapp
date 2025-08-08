import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('default');
  const [fontSize, setFontSize] = useState('medium');
  const [animationSpeed, setAnimationSpeed] = useState('normal');

  // Temas com classes Tailwind
  const themes = {
    default: {
      name: 'Padrão',
      description: 'Tema clássico e limpo',
      classes: {
        background: 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
        surface: 'bg-white',
        card: 'bg-white border border-gray-100 shadow-sm',
        text: 'text-gray-900',
        textSecondary: 'text-gray-600',
        textMuted: 'text-gray-500',
        primary: 'bg-blue-500 hover:bg-blue-600 text-white',
        secondary: 'bg-purple-500 hover:bg-purple-600 text-white',
        accent: 'bg-green-500 hover:bg-green-600 text-white',
        border: 'border-gray-200',
        divider: 'border-gray-100',
        input: 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500',
        button: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300',
        success: 'bg-green-100 text-green-800 border-green-200',
        warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        error: 'bg-red-100 text-red-800 border-red-200',
        info: 'bg-blue-100 text-blue-800 border-blue-200'
      },
      icon: '🎨'
    },
    dark: {
      name: 'Escuro',
      description: 'Tema escuro para uso noturno',
      classes: {
        background: 'bg-gradient-to-br from-gray-900 via-gray-800 to-black',
        surface: 'bg-gray-800',
        card: 'bg-gray-800 border border-gray-700 shadow-sm',
        text: 'text-gray-100',
        textSecondary: 'text-gray-300',
        textMuted: 'text-gray-400',
        primary: 'bg-blue-600 hover:bg-blue-700 text-white',
        secondary: 'bg-purple-600 hover:bg-purple-700 text-white',
        accent: 'bg-green-600 hover:bg-green-700 text-white',
        border: 'border-gray-600',
        divider: 'border-gray-700',
        input: 'bg-gray-700 border-gray-600 text-gray-100 focus:border-blue-500 focus:ring-blue-500',
        button: 'bg-gray-700 hover:bg-gray-600 text-gray-200 border-gray-600',
        success: 'bg-green-900 text-green-200 border-green-700',
        warning: 'bg-yellow-900 text-yellow-200 border-yellow-700',
        error: 'bg-red-900 text-red-200 border-red-700',
        info: 'bg-blue-900 text-blue-200 border-blue-700'
      },
      icon: '🌙'
    },
    nature: {
      name: 'Natureza',
      description: 'Inspirado na natureza e tranquilidade',
      classes: {
        background: 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50',
        surface: 'bg-white',
        card: 'bg-white border border-green-100 shadow-sm',
        text: 'text-green-900',
        textSecondary: 'text-green-700',
        textMuted: 'text-green-600',
        primary: 'bg-green-600 hover:bg-green-700 text-white',
        secondary: 'bg-emerald-600 hover:bg-emerald-700 text-white',
        accent: 'bg-teal-600 hover:bg-teal-700 text-white',
        border: 'border-green-200',
        divider: 'border-green-100',
        input: 'bg-white border-green-300 text-green-900 focus:border-green-500 focus:ring-green-500',
        button: 'bg-green-100 hover:bg-green-200 text-green-700 border-green-300',
        success: 'bg-green-100 text-green-800 border-green-200',
        warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        error: 'bg-red-100 text-red-800 border-red-200',
        info: 'bg-emerald-100 text-emerald-800 border-emerald-200'
      },
      icon: '🌿'
    },
    sunset: {
      name: 'Pôr do Sol',
      description: 'Cores quentes e acolhedoras',
      classes: {
        background: 'bg-gradient-to-br from-orange-50 via-red-50 to-pink-50',
        surface: 'bg-white',
        card: 'bg-white border border-orange-100 shadow-sm',
        text: 'text-orange-900',
        textSecondary: 'text-orange-700',
        textMuted: 'text-orange-600',
        primary: 'bg-orange-500 hover:bg-orange-600 text-white',
        secondary: 'bg-red-500 hover:bg-red-600 text-white',
        accent: 'bg-pink-500 hover:bg-pink-600 text-white',
        border: 'border-orange-200',
        divider: 'border-orange-100',
        input: 'bg-white border-orange-300 text-orange-900 focus:border-orange-500 focus:ring-orange-500',
        button: 'bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-300',
        success: 'bg-green-100 text-green-800 border-green-200',
        warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        error: 'bg-red-100 text-red-800 border-red-200',
        info: 'bg-orange-100 text-orange-800 border-orange-200'
      },
      icon: '🌅'
    },
    ocean: {
      name: 'Oceano',
      description: 'Tranquilidade das águas profundas',
      classes: {
        background: 'bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50',
        surface: 'bg-white',
        card: 'bg-white border border-blue-100 shadow-sm',
        text: 'text-blue-900',
        textSecondary: 'text-blue-700',
        textMuted: 'text-blue-600',
        primary: 'bg-blue-600 hover:bg-blue-700 text-white',
        secondary: 'bg-cyan-600 hover:bg-cyan-700 text-white',
        accent: 'bg-teal-600 hover:bg-teal-700 text-white',
        border: 'border-blue-200',
        divider: 'border-blue-100',
        input: 'bg-white border-blue-300 text-blue-900 focus:border-blue-500 focus:ring-blue-500',
        button: 'bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-300',
        success: 'bg-green-100 text-green-800 border-green-200',
        warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        error: 'bg-red-100 text-red-800 border-red-200',
        info: 'bg-cyan-100 text-cyan-800 border-cyan-200'
      },
      icon: '🌊'
    },
    minimal: {
      name: 'Minimalista',
      description: 'Design limpo e simples',
      classes: {
        background: 'bg-white',
        surface: 'bg-gray-50',
        card: 'bg-gray-50 border border-gray-200 shadow-sm',
        text: 'text-gray-900',
        textSecondary: 'text-gray-700',
        textMuted: 'text-gray-500',
        primary: 'bg-gray-800 hover:bg-gray-900 text-white',
        secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
        accent: 'bg-gray-700 hover:bg-gray-800 text-white',
        border: 'border-gray-300',
        divider: 'border-gray-200',
        input: 'bg-white border-gray-300 text-gray-900 focus:border-gray-500 focus:ring-gray-500',
        button: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300',
        success: 'bg-gray-100 text-gray-800 border-gray-200',
        warning: 'bg-gray-100 text-gray-800 border-gray-200',
        error: 'bg-gray-100 text-gray-800 border-gray-200',
        info: 'bg-gray-100 text-gray-800 border-gray-200'
      },
      icon: '⚪'
    }
  };

  useEffect(() => {
    // Carregar configurações salvas
    const savedTheme = localStorage.getItem('lumii_theme');
    const savedFontSize = localStorage.getItem('lumii_font_size');
    const savedAnimationSpeed = localStorage.getItem('lumii_animation_speed');

    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
    if (savedFontSize) setFontSize(savedFontSize);
    if (savedAnimationSpeed) setAnimationSpeed(savedAnimationSpeed);
  }, []);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('lumii_theme', themeName);
    }
  };

  const changeFontSize = (size) => {
    setFontSize(size);
    localStorage.setItem('lumii_font_size', size);
  };

  const changeAnimationSpeed = (speed) => {
    setAnimationSpeed(speed);
    localStorage.setItem('lumii_animation_speed', speed);
  };

  const getThemeClasses = () => {
    return themes[currentTheme]?.classes || themes.default.classes;
  };

  const getAllThemes = () => {
    return themes;
  };

  const getCurrentTheme = () => {
    return themes[currentTheme] || themes.default;
  };

  // Aplicar classes de fonte e animação ao documento
  useEffect(() => {
    const root = document.documentElement;
    
    // Aplicar tamanho da fonte
    const fontSizes = {
      small: '14px',
      medium: '16px',
      large: '18px'
    };
    root.style.setProperty('--font-size-base', fontSizes[fontSize]);
    
    // Aplicar velocidade de animação
    const animationSpeeds = {
      slow: '0.5s',
      normal: '0.3s',
      fast: '0.1s'
    };
    root.style.setProperty('--animation-duration', animationSpeeds[animationSpeed]);
  }, [fontSize, animationSpeed]);

  const value = {
    currentTheme,
    fontSize,
    animationSpeed,
    changeTheme,
    changeFontSize,
    changeAnimationSpeed,
    getThemeClasses,
    getAllThemes,
    getCurrentTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      <div className={getThemeClasses().background}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

