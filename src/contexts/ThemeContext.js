import React, { createContext, useContext, useState, useEffect } from 'react';
import storageService from '../services/storageService';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium');
  const [animationSpeed, setAnimationSpeed] = useState('normal');
  const [customColors, setCustomColors] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Temas disponíveis
  const themes = {
    light: {
      name: 'Claro',
      colors: {
        primary: '#3b82f6',
        secondary: '#8b5cf6',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#06b6d4',
        background: '#ffffff',
        surface: '#f8fafc',
        text: '#1f2937',
        textSecondary: '#6b7280',
        border: '#e5e7eb',
        shadow: 'rgba(0, 0, 0, 0.1)',
        overlay: 'rgba(0, 0, 0, 0.5)',
        card: '#ffffff',
        cardHover: '#f1f5f9',
        input: '#ffffff',
        inputBorder: '#d1d5db',
        inputFocus: '#3b82f6',
        button: '#3b82f6',
        buttonHover: '#2563eb',
        buttonText: '#ffffff',
        link: '#3b82f6',
        linkHover: '#1d4ed8',
        successLight: '#d1fae5',
        warningLight: '#fef3c7',
        dangerLight: '#fee2e2',
        infoLight: '#cffafe',
      },
      shadows: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
    },
    dark: {
      name: 'Escuro',
      colors: {
        primary: '#60a5fa',
        secondary: '#a78bfa',
        success: '#34d399',
        warning: '#fbbf24',
        danger: '#f87171',
        info: '#22d3ee',
        background: '#0f172a',
        surface: '#1e293b',
        text: '#f1f5f9',
        textSecondary: '#94a3b8',
        border: '#334155',
        shadow: 'rgba(0, 0, 0, 0.3)',
        overlay: 'rgba(0, 0, 0, 0.7)',
        card: '#1e293b',
        cardHover: '#334155',
        input: '#1e293b',
        inputBorder: '#475569',
        inputFocus: '#60a5fa',
        button: '#60a5fa',
        buttonHover: '#3b82f6',
        buttonText: '#0f172a',
        link: '#60a5fa',
        linkHover: '#3b82f6',
        successLight: '#064e3b',
        warningLight: '#451a03',
        dangerLight: '#450a0a',
        infoLight: '#164e63',
      },
      shadows: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
      },
    },
    nature: {
      name: 'Natureza',
      colors: {
        primary: '#059669',
        secondary: '#7c3aed',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#06b6d4',
        background: '#f0fdf4',
        surface: '#ecfdf5',
        text: '#064e3b',
        textSecondary: '#047857',
        border: '#bbf7d0',
        shadow: 'rgba(5, 150, 105, 0.1)',
        overlay: 'rgba(5, 150, 105, 0.3)',
        card: '#ffffff',
        cardHover: '#f0fdf4',
        input: '#ffffff',
        inputBorder: '#bbf7d0',
        inputFocus: '#059669',
        button: '#059669',
        buttonHover: '#047857',
        buttonText: '#ffffff',
        link: '#059669',
        linkHover: '#047857',
        successLight: '#d1fae5',
        warningLight: '#fef3c7',
        dangerLight: '#fee2e2',
        infoLight: '#cffafe',
      },
      shadows: {
        sm: '0 1px 2px 0 rgba(5, 150, 105, 0.1)',
        md: '0 4px 6px -1px rgba(5, 150, 105, 0.15), 0 2px 4px -1px rgba(5, 150, 105, 0.1)',
        lg: '0 10px 15px -3px rgba(5, 150, 105, 0.15), 0 4px 6px -2px rgba(5, 150, 105, 0.1)',
        xl: '0 20px 25px -5px rgba(5, 150, 105, 0.15), 0 10px 10px -5px rgba(5, 150, 105, 0.1)',
      },
    },
    ocean: {
      name: 'Oceano',
      colors: {
        primary: '#0891b2',
        secondary: '#7c3aed',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#06b6d4',
        background: '#f0f9ff',
        surface: '#e0f2fe',
        text: '#0c4a6e',
        textSecondary: '#0369a1',
        border: '#bae6fd',
        shadow: 'rgba(8, 145, 178, 0.1)',
        overlay: 'rgba(8, 145, 178, 0.3)',
        card: '#ffffff',
        cardHover: '#f0f9ff',
        input: '#ffffff',
        inputBorder: '#bae6fd',
        inputFocus: '#0891b2',
        button: '#0891b2',
        buttonHover: '#0e7490',
        buttonText: '#ffffff',
        link: '#0891b2',
        linkHover: '#0e7490',
        successLight: '#d1fae5',
        warningLight: '#fef3c7',
        dangerLight: '#fee2e2',
        infoLight: '#cffafe',
      },
      shadows: {
        sm: '0 1px 2px 0 rgba(8, 145, 178, 0.1)',
        md: '0 4px 6px -1px rgba(8, 145, 178, 0.15), 0 2px 4px -1px rgba(8, 145, 178, 0.1)',
        lg: '0 10px 15px -3px rgba(8, 145, 178, 0.15), 0 4px 6px -2px rgba(8, 145, 178, 0.1)',
        xl: '0 20px 25px -5px rgba(8, 145, 178, 0.15), 0 10px 10px -5px rgba(8, 145, 178, 0.1)',
      },
    },
  };

  // Tamanhos de fonte disponíveis
  const fontSizes = {
    small: {
      name: 'Pequeno',
      scale: 0.875,
      base: 14,
    },
    medium: {
      name: 'Médio',
      scale: 1,
      base: 16,
    },
    large: {
      name: 'Grande',
      scale: 1.125,
      base: 18,
    },
    xlarge: {
      name: 'Extra Grande',
      scale: 1.25,
      base: 20,
    },
  };

  // Velocidades de animação disponíveis
  const animationSpeeds = {
    slow: {
      name: 'Lenta',
      duration: 800,
      easing: 'ease-in-out',
    },
    normal: {
      name: 'Normal',
      duration: 400,
      easing: 'ease-out',
    },
    fast: {
      name: 'Rápida',
      duration: 200,
      easing: 'ease-out',
    },
    instant: {
      name: 'Instantânea',
      duration: 0,
      easing: 'linear',
    },
  };

  // Carregar configurações salvas
  useEffect(() => {
    const loadSavedSettings = async () => {
      try {
        const savedTheme = await storageService.getItem('lumii_theme', 'light');
        const savedFontSize = await storageService.getItem('lumii_font_size', 'medium');
        const savedAnimationSpeed = await storageService.getItem('lumii_animation_speed', 'normal');
        
        setCurrentTheme(savedTheme);
        setFontSize(savedFontSize);
        setAnimationSpeed(savedAnimationSpeed);
      } catch (error) {
        console.error('Erro ao carregar configurações de tema:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSavedSettings();
  }, []);

  // Função para mudar tema
  const changeTheme = async (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      await storageService.setItem('lumii_theme', themeName);
    }
  };

  // Função para mudar tamanho da fonte
  const changeFontSize = async (size) => {
    if (fontSizes[size]) {
      setFontSize(size);
      await storageService.setItem('lumii_font_size', size);
    }
  };

  // Função para mudar velocidade da animação
  const changeAnimationSpeed = async (speed) => {
    if (animationSpeeds[speed]) {
      setAnimationSpeed(speed);
      await storageService.setItem('lumii_animation_speed', speed);
    }
  };

  // Função para obter classes CSS baseadas no tema
  const getThemeClasses = () => {
    const theme = themes[currentTheme];
    const fontSizeConfig = fontSizes[fontSize];
    const animationConfig = animationSpeeds[animationSpeed];

    return {
      colors: theme.colors,
      shadows: theme.shadows,
      fontSize: fontSizeConfig,
      animation: animationConfig,
      themeName: currentTheme,
      isDark: currentTheme === 'dark',
    };
  };

  // Função para obter cor específica
  const getColor = (colorName) => {
    const theme = themes[currentTheme];
    return theme.colors[colorName] || theme.colors.primary;
  };

  // Função para obter sombra específica
  const getShadow = (shadowName) => {
    const theme = themes[currentTheme];
    return theme.shadows[shadowName] || theme.shadows.md;
  };

  // Função para obter tamanho de fonte específico
  const getFontSize = (sizeName) => {
    const fontSizeConfig = fontSizes[fontSize];
    const sizes = {
      xs: fontSizeConfig.base * 0.75,
      sm: fontSizeConfig.base * 0.875,
      base: fontSizeConfig.base,
      lg: fontSizeConfig.base * 1.125,
      xl: fontSizeConfig.base * 1.25,
      '2xl': fontSizeConfig.base * 1.5,
      '3xl': fontSizeConfig.base * 1.875,
      '4xl': fontSizeConfig.base * 2.25,
      '5xl': fontSizeConfig.base * 3,
      '6xl': fontSizeConfig.base * 3.75,
      '7xl': fontSizeConfig.base * 4.5,
      '8xl': fontSizeConfig.base * 6,
      '9xl': fontSizeConfig.base * 8,
    };
    return sizes[sizeName] || fontSizeConfig.base;
  };

  // Função para obter duração da animação
  const getAnimationDuration = () => {
    const animationConfig = animationSpeeds[animationSpeed];
    return animationConfig.duration;
  };

  // Função para obter easing da animação
  const getAnimationEasing = () => {
    const animationConfig = animationSpeeds[animationSpeed];
    return animationConfig.easing;
  };

  // Função para obter estilos de animação
  const getAnimationStyles = () => {
    const duration = getAnimationDuration();
    const easing = getAnimationEasing();
    
    return {
      transition: `all ${duration}ms ${easing}`,
      transitionDuration: `${duration}ms`,
      transitionTimingFunction: easing,
    };
  };

  // Função para alternar entre tema claro e escuro
  const toggleTheme = async () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    await changeTheme(newTheme);
  };

  // Função para resetar configurações
  const resetSettings = async () => {
    try {
      await storageService.removeItem('lumii_theme');
      await storageService.removeItem('lumii_font_size');
      await storageService.removeItem('lumii_animation_speed');
      
      setCurrentTheme('light');
      setFontSize('medium');
      setAnimationSpeed('normal');
    } catch (error) {
      console.error('Erro ao resetar configurações:', error);
    }
  };

  const value = {
    currentTheme,
    themes,
    fontSizes,
    animationSpeeds,
    isLoading,
    changeTheme,
    changeFontSize,
    changeAnimationSpeed,
    getThemeClasses,
    getColor,
    getShadow,
    getFontSize,
    getAnimationDuration,
    getAnimationEasing,
    getAnimationStyles,
    toggleTheme,
    resetSettings,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

