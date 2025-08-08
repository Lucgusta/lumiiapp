import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const ThemeCustomization = () => {
  const { user } = useAuth();
  const { 
    currentTheme, 
    fontSize, 
    animationSpeed, 
    changeTheme, 
    changeFontSize, 
    changeAnimationSpeed, 
    getThemeClasses, 
    getAllThemes, 
    getCurrentTheme 
  } = useTheme();
  
  const [showPreview, setShowPreview] = useState(false);
  const themeClasses = getThemeClasses();
  const themes = getAllThemes();

  const resetToDefault = () => {
    changeTheme('default');
    changeFontSize('medium');
    changeAnimationSpeed('normal');
  };

  const exportTheme = () => {
    const themeData = {
      theme: currentTheme,
      fontSize,
      animationSpeed,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(themeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumii-theme-${currentTheme}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importTheme = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const themeData = JSON.parse(e.target.result);
          if (themeData.fontSize) changeFontSize(themeData.fontSize);
          if (themeData.animationSpeed) changeAnimationSpeed(themeData.animationSpeed);
          if (themeData.theme) changeTheme(themeData.theme);
        } catch (error) {
          alert('Erro ao importar tema. Verifique se o arquivo é válido.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`${themeClasses.card} rounded-xl p-6`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`text-lg font-semibold ${themeClasses.text}`}>Personalização</h3>
            <p className={`text-sm ${themeClasses.textSecondary}`}>Personalize a aparência do Lumii</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`px-4 py-2 ${themeClasses.primary} rounded-lg transition-colors`}
            >
              {showPreview ? 'Ocultar' : 'Mostrar'} Preview
            </button>
            <button
              onClick={resetToDefault}
              className={`px-4 py-2 ${themeClasses.button} rounded-lg transition-colors`}
            >
              Resetar
            </button>
          </div>
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <h4 className={`font-semibold ${themeClasses.text} mb-3`}>Preview do Tema</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`${themeClasses.surface} p-3 rounded-lg shadow-sm`}>
                <div className={`w-full h-8 ${themeClasses.primary.split(' ')[0]} rounded mb-2`}></div>
                <div className={`text-sm font-medium ${themeClasses.text}`}>Botão Primário</div>
              </div>
              <div className={`${themeClasses.surface} p-3 rounded-lg shadow-sm`}>
                <div className={`w-full h-8 ${themeClasses.secondary.split(' ')[0]} rounded mb-2`}></div>
                <div className={`text-sm font-medium ${themeClasses.text}`}>Botão Secundário</div>
              </div>
              <div className={`${themeClasses.surface} p-3 rounded-lg shadow-sm`}>
                <div className={`w-full h-8 ${themeClasses.accent.split(' ')[0]} rounded mb-2`}></div>
                <div className={`text-sm font-medium ${themeClasses.text}`}>Botão Accent</div>
              </div>
              <div className={`${themeClasses.surface} p-3 rounded-lg shadow-sm`}>
                <div className={`w-full h-8 bg-gray-200 rounded mb-2`}></div>
                <div className={`text-sm font-medium ${themeClasses.text}`}>Superfície</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Theme Selection */}
      <div className={`${themeClasses.card} rounded-xl p-6`}>
        <h4 className={`text-lg font-semibold ${themeClasses.text} mb-4`}>Temas Predefinidos</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(themes).map(([key, theme]) => (
            <button
              key={key}
              onClick={() => changeTheme(key)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                currentTheme === key
                  ? 'border-blue-500 bg-blue-50'
                  : `${themeClasses.border} hover:${themeClasses.border}`
              }`}
            >
              <div className="text-3xl mb-2">{theme.icon}</div>
              <div className={`font-medium ${themeClasses.text}`}>{theme.name}</div>
              <div className={`text-xs ${themeClasses.textSecondary}`}>{theme.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Typography Settings */}
      <div className={`${themeClasses.card} rounded-xl p-6`}>
        <h4 className={`text-lg font-semibold ${themeClasses.text} mb-4`}>Tipografia</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={`text-sm font-medium ${themeClasses.text} mb-2 block`}>
              Tamanho da Fonte
            </label>
            <div className="flex space-x-2">
              {['small', 'medium', 'large'].map((size) => (
                <button
                  key={size}
                  onClick={() => changeFontSize(size)}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    fontSize === size
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : `${themeClasses.border} ${themeClasses.text} hover:${themeClasses.button}`
                  }`}
                >
                  {size === 'small' ? 'Pequeno' : size === 'medium' ? 'Médio' : 'Grande'}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className={`text-sm font-medium ${themeClasses.text} mb-2 block`}>
              Velocidade de Animação
            </label>
            <div className="flex space-x-2">
              {['slow', 'normal', 'fast'].map((speed) => (
                <button
                  key={speed}
                  onClick={() => changeAnimationSpeed(speed)}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    animationSpeed === speed
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : `${themeClasses.border} ${themeClasses.text} hover:${themeClasses.button}`
                  }`}
                >
                  {speed === 'slow' ? 'Lenta' : speed === 'normal' ? 'Normal' : 'Rápida'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Import/Export */}
      <div className={`${themeClasses.card} rounded-xl p-6`}>
        <h4 className={`text-lg font-semibold ${themeClasses.text} mb-4`}>Importar/Exportar</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`text-sm font-medium ${themeClasses.text} mb-2 block`}>
              Exportar Tema Atual
            </label>
            <button
              onClick={exportTheme}
              className={`w-full px-4 py-2 ${themeClasses.accent} rounded-lg transition-colors`}
            >
              📤 Exportar Tema
            </button>
          </div>
          
          <div>
            <label className={`text-sm font-medium ${themeClasses.text} mb-2 block`}>
              Importar Tema
            </label>
            <input
              type="file"
              accept=".json"
              onChange={importTheme}
              className="hidden"
              id="theme-import"
            />
            <label
              htmlFor="theme-import"
              className={`w-full px-4 py-2 ${themeClasses.primary} rounded-lg transition-colors cursor-pointer text-center block`}
            >
              📥 Importar Tema
            </label>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={`${themeClasses.card} rounded-xl p-6`}>
        <h4 className={`text-lg font-semibold ${themeClasses.text} mb-4`}>Ações Rápidas</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => changeTheme('dark')}
            className="p-4 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <div className="text-2xl mb-2">🌙</div>
            <div className="text-sm font-medium">Modo Escuro</div>
          </button>
          <button
            onClick={() => changeTheme('nature')}
            className="p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <div className="text-2xl mb-2">🌿</div>
            <div className="text-sm font-medium">Natureza</div>
          </button>
          <button
            onClick={() => changeTheme('sunset')}
            className="p-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <div className="text-2xl mb-2">🌅</div>
            <div className="text-sm font-medium">Pôr do Sol</div>
          </button>
          <button
            onClick={() => changeTheme('ocean')}
            className="p-4 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
          >
            <div className="text-2xl mb-2">🌊</div>
            <div className="text-sm font-medium">Oceano</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomization;