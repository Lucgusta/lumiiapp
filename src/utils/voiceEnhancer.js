// Sistema de Aprimoramento de Voz com IA
// Utiliza técnicas avançadas para tornar a fala mais natural e humana

class VoiceEnhancer {
  constructor() {
    this.audioContext = null;
    this.userLocation = null;
    this.userCountry = null;
    this.userRegion = null;
    
    // Perfis de voz baseados em localização
    this.voiceProfiles = {
      // Brasil - Sotaque brasileiro
      'BR': {
        pitch: 0.9,
        rate: 0.75,
        volume: 0.8,
        emphasis: 1.1,
        pauseMultiplier: 1.2,
        accent: 'brasileiro',
        voicePreferences: ['pt-BR', 'pt-BR-x-ptb-local', 'pt-BR-x-ptb']
      },
      // Portugal - Sotaque português
      'PT': {
        pitch: 0.95,
        rate: 0.7,
        volume: 0.75,
        emphasis: 1.05,
        pauseMultiplier: 1.3,
        accent: 'português',
        voicePreferences: ['pt-PT', 'pt-PT-x-ptg-local', 'pt-PT-x-ptg']
      },
      // Angola - Sotaque angolano
      'AO': {
        pitch: 0.88,
        rate: 0.72,
        volume: 0.78,
        emphasis: 1.08,
        pauseMultiplier: 1.25,
        accent: 'angolano',
        voicePreferences: ['pt-AO', 'pt-BR', 'pt-PT']
      },
      // Moçambique - Sotaque moçambicano
      'MZ': {
        pitch: 0.92,
        rate: 0.73,
        volume: 0.77,
        emphasis: 1.06,
        pauseMultiplier: 1.28,
        accent: 'moçambicano',
        voicePreferences: ['pt-MZ', 'pt-BR', 'pt-PT']
      },
      // Cabo Verde - Sotaque cabo-verdiano
      'CV': {
        pitch: 0.87,
        rate: 0.71,
        volume: 0.76,
        emphasis: 1.07,
        pauseMultiplier: 1.26,
        accent: 'cabo-verdiano',
        voicePreferences: ['pt-CV', 'pt-BR', 'pt-PT']
      },
      // Guiné-Bissau - Sotaque guineense
      'GW': {
        pitch: 0.89,
        rate: 0.74,
        volume: 0.79,
        emphasis: 1.09,
        pauseMultiplier: 1.24,
        accent: 'guineense',
        voicePreferences: ['pt-GW', 'pt-BR', 'pt-PT']
      },
      // São Tomé e Príncipe - Sotaque são-tomense
      'ST': {
        pitch: 0.91,
        rate: 0.72,
        volume: 0.78,
        emphasis: 1.08,
        pauseMultiplier: 1.27,
        accent: 'são-tomense',
        voicePreferences: ['pt-ST', 'pt-BR', 'pt-PT']
      },
      // Timor-Leste - Sotaque timorense
      'TL': {
        pitch: 0.93,
        rate: 0.73,
        volume: 0.77,
        emphasis: 1.06,
        pauseMultiplier: 1.29,
        accent: 'timorense',
        voicePreferences: ['pt-TL', 'pt-BR', 'pt-PT']
      },
      // Macau - Sotaque macaense
      'MO': {
        pitch: 0.94,
        rate: 0.71,
        volume: 0.76,
        emphasis: 1.05,
        pauseMultiplier: 1.3,
        accent: 'macaense',
        voicePreferences: ['pt-MO', 'pt-PT', 'pt-BR']
      },
      // Estados Unidos - Sotaque americano (para usuários que preferem inglês)
      'US': {
        pitch: 0.9,
        rate: 0.75,
        volume: 0.8,
        emphasis: 1.1,
        pauseMultiplier: 1.2,
        accent: 'americano',
        voicePreferences: ['en-US', 'en-US-x-sfg-local', 'en-US-x-sfg']
      },
      // Reino Unido - Sotaque britânico
      'GB': {
        pitch: 0.92,
        rate: 0.7,
        volume: 0.75,
        emphasis: 1.05,
        pauseMultiplier: 1.3,
        accent: 'britânico',
        voicePreferences: ['en-GB', 'en-GB-x-gbg-local', 'en-GB-x-gbg']
      },
      // Padrão para outros países
      'default': {
        pitch: 0.9,
        rate: 0.75,
        volume: 0.8,
        emphasis: 1.1,
        pauseMultiplier: 1.2,
        accent: 'padrão',
        voicePreferences: ['pt-BR', 'pt-PT', 'en-US']
      }
    };
    
    // Perfis de voz personalizados (mantidos do sistema anterior)
    this.customProfiles = {
      natural: {
        pitch: 0.9,
        rate: 0.75,
        volume: 0.8,
        emphasis: 1.1,
        pauseMultiplier: 1.2
      },
      warm: {
        pitch: 0.85,
        rate: 0.7,
        volume: 0.85,
        emphasis: 1.15,
        pauseMultiplier: 1.3
      },
      calm: {
        pitch: 0.95,
        rate: 0.65,
        volume: 0.75,
        emphasis: 1.05,
        pauseMultiplier: 1.4
      },
      energetic: {
        pitch: 1.05,
        rate: 0.8,
        volume: 0.9,
        emphasis: 1.2,
        pauseMultiplier: 1.1
      }
    };
    
    this.currentProfile = 'natural';
    this.enhancementEnabled = true;
    this.voiceCache = new Map();
    this.pronunciationGuide = this.createPronunciationGuide();
    this.locationDetected = false;
  }

  // Inicializar o sistema de aprimoramento
  async init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      console.log('Sistema de aprimoramento de voz inicializado');
      
      // Carregar configurações salvas
      this.loadSavedSettings();
      
      // Detectar localização do usuário
      await this.detectUserLocation();
      
      return true;
    } catch (error) {
      console.error('Erro ao inicializar sistema de voz:', error);
      return false;
    }
  }

  // Carregar configurações salvas
  loadSavedSettings() {
    try {
      const savedCountry = localStorage.getItem('userCountry');
      const savedRegion = localStorage.getItem('userRegion');
      const savedProfile = localStorage.getItem('voiceProfile');
      
      if (savedCountry && savedRegion) {
        this.userCountry = savedCountry;
        this.userRegion = savedRegion;
        this.locationDetected = true;
        console.log(`Configurações carregadas: ${savedCountry} - ${savedRegion}`);
      }
      
      if (savedProfile && this.voiceProfiles[savedProfile]) {
        this.currentProfile = savedProfile;
        console.log(`Perfil de voz carregado: ${savedProfile}`);
      }
    } catch (error) {
      console.warn('Erro ao carregar configurações salvas:', error);
    }
  }

  // Detectar localização do usuário
  async detectUserLocation() {
    try {
      // Primeiro, tentar usar a API de geolocalização do navegador
      if (navigator.geolocation) {
        const position = await this.getCurrentPosition();
        if (position) {
          await this.reverseGeocode(position.coords.latitude, position.coords.longitude);
          return;
        }
      }
      
      // Se não conseguir geolocalização, usar IP para detectar país
      await this.detectLocationByIP();
      
    } catch (error) {
      console.warn('Erro ao detectar localização:', error);
      // Usar configuração padrão
      this.userCountry = 'BR';
      this.userRegion = 'default';
    }
  }

  // Obter posição atual
  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => {
          console.warn('Erro na geolocalização:', error);
          reject(error);
        },
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000 // 5 minutos
        }
      );
    });
  }

  // Fazer reverse geocoding para obter país/região
  async reverseGeocode(lat, lng) {
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=pt`
      );
      
      if (response.ok) {
        const data = await response.json();
        this.userCountry = data.countryCode;
        this.userRegion = data.locality || data.principalSubdivision || 'default';
        this.locationDetected = true;
        
        console.log(`Localização detectada: ${data.countryName} (${data.countryCode})`);
        console.log(`Região: ${this.userRegion}`);
        
        // Aplicar perfil de voz baseado na localização
        this.applyLocationBasedVoiceProfile();
      }
    } catch (error) {
      console.warn('Erro no reverse geocoding:', error);
      // Fallback para detecção por IP
      await this.detectLocationByIP();
    }
  }

  // Detectar localização por IP
  async detectLocationByIP() {
    try {
      const response = await fetch('https://api.ipapi.com/api/check?access_key=free');
      
      if (response.ok) {
        const data = await response.json();
        this.userCountry = data.country_code;
        this.userRegion = data.region_name || 'default';
        this.locationDetected = true;
        
        console.log(`Localização por IP detectada: ${data.country_name} (${data.country_code})`);
        console.log(`Região: ${this.userRegion}`);
        
        // Aplicar perfil de voz baseado na localização
        this.applyLocationBasedVoiceProfile();
      }
    } catch (error) {
      console.warn('Erro na detecção por IP:', error);
      // Usar configuração padrão
      this.userCountry = 'BR';
      this.userRegion = 'default';
      this.applyLocationBasedVoiceProfile();
    }
  }

  // Aplicar perfil de voz baseado na localização
  applyLocationBasedVoiceProfile() {
    const countryProfile = this.voiceProfiles[this.userCountry];
    
    if (countryProfile) {
      // Aplicar configurações do país
      this.currentProfile = this.userCountry;
      console.log(`Perfil de voz aplicado: ${countryProfile.accent}`);
      
      // Salvar preferência no localStorage
      localStorage.setItem('voiceProfile', this.userCountry);
      localStorage.setItem('userCountry', this.userCountry);
      localStorage.setItem('userRegion', this.userRegion);
    } else {
      // Usar perfil padrão
      this.currentProfile = 'default';
      console.log('Usando perfil de voz padrão');
    }
  }

  // Obter informações de localização do usuário
  getUserLocationInfo() {
    return {
      country: this.userCountry,
      region: this.userRegion,
      detected: this.locationDetected,
      profile: this.currentProfile,
      accent: this.voiceProfiles[this.currentProfile]?.accent || 'padrão'
    };
  }

  // Definir localização manualmente
  setUserLocation(countryCode, region = 'default') {
    this.userCountry = countryCode;
    this.userRegion = region;
    this.locationDetected = true;
    
    // Salvar no localStorage
    localStorage.setItem('userCountry', countryCode);
    localStorage.setItem('userRegion', region);
    
    // Aplicar perfil correspondente
    this.applyLocationBasedVoiceProfile();
    
    console.log(`Localização definida manualmente: ${countryCode} - ${region}`);
  }

  // Criar guia de pronúncia para palavras em português
  createPronunciationGuide() {
    return {
      // Palavras comuns em exercícios de meditação
      'respiração': 'respiração',
      'meditação': 'meditação',
      'relaxamento': 'relaxamento',
      'concentração': 'concentração',
      'atenção': 'atenção',
      'paz': 'paz',
      'tranquilidade': 'tranquilidade',
      'harmonia': 'harmonia',
      'equilíbrio': 'equilíbrio',
      'serenidade': 'serenidade',
      
      // Números e tempos
      'quatro': 'quatro',
      'sete': 'sete',
      'oito': 'oito',
      'dez': 'dez',
      'quinze': 'quinze',
      'trinta': 'trinta',
      'sessenta': 'sessenta',
      
      // Instruções de respiração
      'inspire': 'inspire',
      'expire': 'expire',
      'segure': 'segure',
      'solte': 'solte',
      'profundamente': 'profundamente',
      'lentamente': 'lentamente',
      'suavemente': 'suavemente',
      
      // Estados emocionais
      'calma': 'calma',
      'tranquilo': 'tranquilo',
      'relaxado': 'relaxado',
      'presente': 'presente',
      'consciente': 'consciente',
      'focado': 'focado'
    };
  }

  // Aplicar aprimoramentos de IA na voz
  enhanceVoice(utterance, profile = 'natural') {
    if (!this.enhancementEnabled) return utterance;

    const voiceProfile = this.voiceProfiles[profile] || this.voiceProfiles.natural;
    
    // Aplicar perfil de voz
    utterance.pitch = voiceProfile.pitch;
    utterance.rate = voiceProfile.rate;
    utterance.volume = voiceProfile.volume;

    // Melhorar o texto com técnicas de IA
    utterance.text = this.enhanceText(utterance.text, voiceProfile);
    
    // Adicionar eventos para controle fino
    this.addVoiceEvents(utterance);
    
    return utterance;
  }

  // Aprimorar texto usando técnicas de IA
  enhanceText(text, profile) {
    let enhancedText = text;

    // 1. Aplicar pausas naturais baseadas em pontuação
    enhancedText = this.addNaturalPauses(enhancedText, profile.pauseMultiplier);

    // 2. Melhorar pronúncia de palavras específicas
    enhancedText = this.improvePronunciation(enhancedText);

    // 3. Adicionar ênfase em palavras importantes
    enhancedText = this.addEmphasis(enhancedText, profile.emphasis);

    // 4. Aplicar variação de velocidade natural
    enhancedText = this.addSpeedVariation(enhancedText);

    // 5. Melhorar entonação
    enhancedText = this.improveIntonation(enhancedText);

    return enhancedText;
  }

  // Adicionar pausas naturais
  addNaturalPauses(text, pauseMultiplier) {
    return text
      .replace(/\./g, `...${' '.repeat(Math.floor(pauseMultiplier * 2))}`)
      .replace(/,/g, `,${' '.repeat(Math.floor(pauseMultiplier))}`)
      .replace(/:/g, `:${' '.repeat(Math.floor(pauseMultiplier))}`)
      .replace(/;/g, `;${' '.repeat(Math.floor(pauseMultiplier * 1.5))}`)
      .replace(/\?/g, `?${' '.repeat(Math.floor(pauseMultiplier * 2))}`)
      .replace(/!/g, `!${' '.repeat(Math.floor(pauseMultiplier * 2))}`);
  }

  // Melhorar pronúncia
  improvePronunciation(text) {
    let improvedText = text;
    
    // Aplicar guia de pronúncia
    Object.entries(this.pronunciationGuide).forEach(([word, pronunciation]) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      improvedText = improvedText.replace(regex, pronunciation);
    });

    // Melhorar pronúncia de números
    improvedText = improvedText
      .replace(/\b4\b/g, 'quatro')
      .replace(/\b7\b/g, 'sete')
      .replace(/\b8\b/g, 'oito')
      .replace(/\b10\b/g, 'dez')
      .replace(/\b15\b/g, 'quinze')
      .replace(/\b30\b/g, 'trinta')
      .replace(/\b60\b/g, 'sessenta');

    return improvedText;
  }

  // Adicionar ênfase em palavras importantes
  addEmphasis(text, emphasisLevel) {
    const importantWords = [
      'respire', 'inspire', 'expire', 'segure', 'solte',
      'relaxe', 'concentre', 'foque', 'observe', 'sinta',
      'paz', 'calma', 'tranquilidade', 'harmonia', 'equilíbrio'
    ];

    let emphasizedText = text;
    importantWords.forEach(word => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      emphasizedText = emphasizedText.replace(regex, `<emphasis level="${emphasisLevel}">${word}</emphasis>`);
    });

    return emphasizedText;
  }

  // Adicionar variação de velocidade natural
  addSpeedVariation(text) {
    // Palavras que devem ser faladas mais lentamente
    const slowWords = ['lentamente', 'suavemente', 'profundamente', 'gradualmente'];
    
    let variedText = text;
    slowWords.forEach(word => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      variedText = variedText.replace(regex, `<prosody rate="slow">${word}</prosody>`);
    });

    return variedText;
  }

  // Melhorar entonação
  improveIntonation(text) {
    // Adicionar entonação de pergunta para frases interrogativas
    text = text.replace(/([^.!?]+)\?/g, '<prosody pitch="high">$1?</prosody>');
    
    // Adicionar entonação de afirmação para frases afirmativas
    text = text.replace(/([^.!?]+)\./g, '<prosody pitch="medium">$1.</prosody>');
    
    return text;
  }

  // Adicionar eventos para controle fino da voz
  addVoiceEvents(utterance) {
    utterance.onstart = () => {
      console.log('Voz aprimorada iniciada');
      this.applyRealTimeEnhancements(utterance);
    };

    utterance.onend = () => {
      console.log('Voz aprimorada finalizada');
    };

    utterance.onpause = () => {
      console.log('Voz pausada');
    };

    utterance.onresume = () => {
      console.log('Voz retomada');
    };

    utterance.onerror = (event) => {
      console.error('Erro na voz aprimorada:', event);
    };
  }

  // Aplicar aprimoramentos em tempo real
  applyRealTimeEnhancements(utterance) {
    if (!this.audioContext) return;

    try {
      // Criar filtros para melhorar a qualidade do áudio
      const source = this.audioContext.createMediaElementSource(utterance);
      const compressor = this.audioContext.createDynamicsCompressor();
      const equalizer = this.createEqualizer();
      const reverb = this.createReverb();

      // Conectar os filtros
      source.connect(compressor);
      compressor.connect(equalizer);
      equalizer.connect(reverb);
      reverb.connect(this.audioContext.destination);

      // Configurar compressor para voz mais natural
      compressor.threshold.setValueAtTime(-24, this.audioContext.currentTime);
      compressor.knee.setValueAtTime(30, this.audioContext.currentTime);
      compressor.ratio.setValueAtTime(12, this.audioContext.currentTime);
      compressor.attack.setValueAtTime(0.003, this.audioContext.currentTime);
      compressor.release.setValueAtTime(0.25, this.audioContext.currentTime);

    } catch (error) {
      console.warn('Aprimoramentos em tempo real não aplicados:', error);
    }
  }

  // Criar equalizador para melhorar frequências da voz
  createEqualizer() {
    const bands = [
      { frequency: 80, type: 'lowshelf', gain: 3 },
      { frequency: 200, type: 'peaking', gain: -2 },
      { frequency: 800, type: 'peaking', gain: 4 },
      { frequency: 2000, type: 'peaking', gain: 6 },
      { frequency: 5000, type: 'peaking', gain: 3 },
      { frequency: 8000, type: 'highshelf', gain: 2 }
    ];

    const filters = bands.map(band => {
      const filter = this.audioContext.createBiquadFilter();
      filter.type = band.type;
      filter.frequency.setValueAtTime(band.frequency, this.audioContext.currentTime);
      filter.gain.setValueAtTime(band.gain, this.audioContext.currentTime);
      return filter;
    });

    // Conectar filtros em série
    filters.reduce((prev, curr) => {
      prev.connect(curr);
      return curr;
    });

    return filters[0];
  }

  // Criar reverb sutil para voz mais natural
  createReverb() {
    const convolver = this.audioContext.createConvolver();
    const gainNode = this.audioContext.createGain();
    
    // Configurar reverb sutil
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    
    convolver.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    return convolver;
  }

  // Selecionar a melhor voz disponível
  selectBestVoice() {
    const voices = window.speechSynthesis.getVoices();
    
    // Obter perfil de voz baseado na localização
    const locationProfile = this.voiceProfiles[this.currentProfile] || this.voiceProfiles.default;
    const voicePreferences = locationProfile.voicePreferences || ['pt-BR', 'pt-PT', 'en-US'];
    
    // Sistema de pontuação baseado na localização
    const voiceScores = voices.map(voice => {
      let score = 0;
      
      // Priorizar vozes baseadas na localização do usuário
      const preferredIndex = voicePreferences.findIndex(pref => 
        voice.lang === pref || voice.lang.startsWith(pref)
      );
      
      if (preferredIndex !== -1) {
        // Pontuação decrescente baseada na ordem de preferência
        score += (voicePreferences.length - preferredIndex) * 100;
      }
      
      // Voz feminina (geralmente mais natural para meditação)
      if (voice.name.toLowerCase().includes('female') || 
          voice.name.includes('Maria') || 
          voice.name.includes('Ana') ||
          voice.name.includes('Sofia') ||
          voice.name.includes('Joana') ||
          voice.name.includes('Isabel')) {
        score += 50;
      }
      
      // Voz com boa qualidade
      if (voice.localService) score += 25;
      
      // Preferir vozes específicas conhecidas
      if (voice.name.includes('Google')) score += 20;
      if (voice.name.includes('Microsoft')) score += 15;
      if (voice.name.includes('Siri')) score += 10;
      
      // Bônus para vozes que correspondem ao sotaque detectado
      if (this.userCountry && voice.lang.includes(this.userCountry.toLowerCase())) {
        score += 30;
      }
      
      // Bônus para vozes em português se o usuário está em país lusófono
      const lusophoneCountries = ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL', 'MO'];
      if (lusophoneCountries.includes(this.userCountry) && voice.lang.startsWith('pt-')) {
        score += 40;
      }
      
      return { voice, score };
    });

    // Ordenar por pontuação e retornar a melhor
    voiceScores.sort((a, b) => b.score - a.score);
    
    const bestVoice = voiceScores[0]?.voice || voices[0];
    
    if (bestVoice) {
      console.log(`Voz selecionada: ${bestVoice.name} (${bestVoice.lang})`);
      console.log(`Sotaque aplicado: ${locationProfile.accent}`);
      console.log(`País detectado: ${this.userCountry || 'Não detectado'}`);
    }
    
    return bestVoice;
  }

  // Falar texto com aprimoramentos de IA
  speakEnhancedText(text, options = {}) {
    if (!window.speechSynthesis) {
      console.error('Speech synthesis não suportado');
      return;
    }

    // Cancelar fala anterior
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance();
    
    // Definir idioma baseado na localização
    const locationProfile = this.voiceProfiles[this.currentProfile] || this.voiceProfiles.default;
    if (locationProfile.voicePreferences && locationProfile.voicePreferences[0]) {
      utterance.lang = locationProfile.voicePreferences[0];
    } else {
      utterance.lang = 'pt-BR';
    }
    
    utterance.text = text;

    // Aplicar aprimoramentos de IA baseados na localização
    const profileToUse = options.profile || this.currentProfile;
    this.enhanceVoice(utterance, profileToUse);

    // Selecionar melhor voz baseada na localização
    const bestVoice = this.selectBestVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
      console.log(`Usando voz aprimorada: ${bestVoice.name} (${bestVoice.lang})`);
      console.log(`Sotaque aplicado: ${locationProfile.accent}`);
    }

    // Configurar opções adicionais
    if (options.volume !== undefined) {
      utterance.volume = options.volume;
    }

    if (options.onStart) utterance.onstart = options.onStart;
    if (options.onEnd) utterance.onend = options.onEnd;
    if (options.onError) utterance.onerror = options.onError;

    // Falar com aprimoramentos
    window.speechSynthesis.speak(utterance);
    
    return utterance;
  }

  // Treinar perfil de voz personalizado
  trainVoiceProfile(name, settings) {
    this.voiceProfiles[name] = {
      pitch: settings.pitch || 0.9,
      rate: settings.rate || 0.75,
      volume: settings.volume || 0.8,
      emphasis: settings.emphasis || 1.1,
      pauseMultiplier: settings.pauseMultiplier || 1.2
    };
    
    console.log(`Perfil de voz "${name}" treinado com sucesso`);
  }

  // Definir perfil de voz atual
  setVoiceProfile(profileName) {
    if (this.voiceProfiles[profileName]) {
      this.currentProfile = profileName;
      console.log(`Perfil de voz alterado para: ${profileName}`);
    } else {
      console.warn(`Perfil de voz "${profileName}" não encontrado`);
    }
  }

  // Habilitar/desabilitar aprimoramentos
  setEnhancementEnabled(enabled) {
    this.enhancementEnabled = enabled;
    console.log(`Aprimoramentos de voz ${enabled ? 'habilitados' : 'desabilitados'}`);
  }

  // Obter perfis disponíveis
  getAvailableProfiles() {
    return Object.keys(this.voiceProfiles);
  }

  // Obter configurações do perfil atual
  getCurrentProfileSettings() {
    return this.voiceProfiles[this.currentProfile];
  }

  // Limpar cache de voz
  clearVoiceCache() {
    this.voiceCache.clear();
    console.log('Cache de voz limpo');
  }
}

// Exportar instância singleton
const voiceEnhancer = new VoiceEnhancer();
export default voiceEnhancer; 