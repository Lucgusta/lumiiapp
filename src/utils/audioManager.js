// Sistema de Gerenciamento de Áudio Avançado para Exercícios
class AudioManager {
  constructor() {
    this.audioContext = null;
    this.backgroundAudio = null;
    this.guideAudio = null;
    this.breathingAudio = null;
    this.meditationAudio = null;
    this.isAudioEnabled = true;
    this.volume = 0.7;
    this.masterGain = null;
    this.backgroundGain = null;
    this.voiceGain = null;
    this.effectsGain = null;
    
    // Sistema de cache para melhorar performance
    this.audioCache = new Map();
    this.cacheSize = 10; // Máximo de 10 arquivos em cache
    this.isInitialized = false;
    
    // Sons relaxantes naturais e suaves
    this.relaxingSounds = {
      nature: {
        url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
        name: 'Sons da Natureza',
        frequency: 432, // Frequência harmônica
        type: 'ambient'
      },
      rain: {
        url: 'https://www.soundjay.com/misc/sounds/rain-01.wav',
        name: 'Chuva Suave',
        frequency: 396, // Frequência harmônica
        type: 'ambient'
      },
      waves: {
        url: 'https://www.soundjay.com/misc/sounds/ocean-wave-1.wav',
        name: 'Ondas do Mar',
        frequency: 528, // Frequência harmônica
        type: 'ambient'
      },
      forest: {
        url: 'https://www.soundjay.com/misc/sounds/forest-ambience-1.wav',
        name: 'Floresta',
        frequency: 396, // Frequência harmônica
        type: 'ambient'
      },
      whiteNoise: {
        url: 'https://www.soundjay.com/misc/sounds/white-noise-1.wav',
        name: 'Ruído Branco',
        frequency: 0,
        type: 'noise'
      },
      meditation: {
        url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
        name: 'Meditação',
        frequency: 432, // Frequência harmônica
        type: 'meditation'
      }
    };

    // Sons de interface e botões
    this.interfaceSounds = {
      buttonClick: {
        frequency: 800,
        duration: 0.1,
        type: 'click'
      },
      buttonHover: {
        frequency: 600,
        duration: 0.05,
        type: 'hover'
      },
      meditationStart: {
        frequency: 432,
        duration: 2.0,
        type: 'meditation'
      },
      meditationEnd: {
        frequency: 528,
        duration: 3.0,
        type: 'meditation'
      },
      progressComplete: {
        frequency: 660,
        duration: 1.5,
        type: 'success'
      },
      transition: {
        frequency: 396,
        duration: 0.8,
        type: 'transition'
      }
    };

    // Guias auditivos melhorados para exercícios com instruções completas
    this.exerciseGuides = {
      breathing: {
        'Respiração 4-7-8': [
          { time: 0, text: 'Vamos começar a respiração 4-7-8. Sente-se confortavelmente, com as costas retas e os pés apoiados no chão. Relaxe os ombros e feche os olhos suavemente.', volume: 0.7 },
          { time: 3, text: 'Agora inspire pelo nariz por 4 segundos. Sinta o ar entrando suavemente, enchendo seus pulmões...', volume: 0.6 },
          { time: 7, text: 'Segure a respiração por 7 segundos. Mantenha-se calmo e presente neste momento...', volume: 0.5 },
          { time: 14, text: 'Expire pela boca por 8 segundos. Deixe sair toda a tensão e preocupação...', volume: 0.6 },
          { time: 22, text: 'Repita o ciclo. Inspire por 4 segundos, sentindo a calma se espalhar pelo seu corpo...', volume: 0.5 },
          { time: 26, text: 'Segure por 7 segundos, conectando-se com o momento presente...', volume: 0.4 },
          { time: 33, text: 'Expire por 8 segundos, liberando qualquer tensão restante...', volume: 0.5 }
        ],
        'Respiração Quadrada': [
          { time: 0, text: 'Vamos praticar a respiração quadrada. Esta técnica ajuda a acalmar a mente e melhorar o foco. Sente-se confortavelmente.', volume: 0.7 },
          { time: 3, text: 'Inspire pelo nariz por 4 segundos. Sinta o ar preenchendo seus pulmões de forma suave e controlada...', volume: 0.6 },
          { time: 7, text: 'Segure a respiração por 4 segundos. Mantenha-se presente e consciente...', volume: 0.5 },
          { time: 11, text: 'Expire pela boca por 4 segundos. Deixe sair o ar de forma lenta e controlada...', volume: 0.6 },
          { time: 15, text: 'Segure por 4 segundos com os pulmões vazios. Sinta a calma se estabelecer...', volume: 0.5 },
          { time: 19, text: 'Repita o ciclo. Inspire por 4, segure por 4, expire por 4, segure por 4...', volume: 0.4 }
        ]
      },
      meditation: {
        'Meditação Mindfulness': [
          { time: 0, text: 'Bem-vindo à meditação mindfulness. Encontre uma posição confortável, com as costas retas mas relaxadas. Pode sentar-se em uma cadeira ou no chão, como preferir.', volume: 0.8 },
          { time: 5, text: 'Feche os olhos suavemente ou mantenha-os semiabertos, focando em um ponto à sua frente. Respire naturalmente, sem tentar controlar a respiração.', volume: 0.7 },
          { time: 15, text: 'Agora foque na sua respiração natural. Observe como o ar entra e sai dos seus pulmões. Sinta o movimento do seu peito e abdômen.', volume: 0.6 },
          { time: 30, text: 'Quando sua mente divagar, o que é natural, simplesmente observe os pensamentos sem julgá-los. Deixe-os passar como nuvens no céu.', volume: 0.5 },
          { time: 45, text: 'Gentilmente, traga sua atenção de volta à respiração. Não se critique por ter se distraído. Isso faz parte da prática.', volume: 0.5 },
          { time: 60, text: 'Continue observando sua respiração. Mantenha-se presente no momento atual, sem se preocupar com o passado ou futuro.', volume: 0.4 },
          { time: 75, text: 'Sinta a paz e a tranquilidade que surgem quando você simplesmente está presente. Permaneça neste estado de consciência.', volume: 0.4 }
        ],
        'Meditação Guiada': [
          { time: 0, text: 'Vamos fazer uma meditação guiada relaxante. Sinta-se confortável e permita-se relaxar completamente. Deixe de lado todas as preocupações por alguns minutos.', volume: 0.8 },
          { time: 5, text: 'Imagine um lugar tranquilo e sereno. Pode ser uma praia, uma floresta, ou qualquer lugar que te traga paz. Visualize este lugar em detalhes.', volume: 0.7 },
          { time: 15, text: 'Sinta a paz e a calma ao seu redor. Observe as cores, os sons, as sensações deste lugar especial. Deixe-se envolver por esta tranquilidade.', volume: 0.6 },
          { time: 30, text: 'Agora, observe seus pensamentos. Deixe-os passarem como nuvens no céu, sem se apegar a nenhum deles. Apenas observe e deixe ir.', volume: 0.5 },
          { time: 45, text: 'Mantenha-se neste estado de tranquilidade. Sinta como seu corpo e mente se tornam mais leves e relaxados a cada respiração.', volume: 0.5 },
          { time: 60, text: 'Permaneça neste lugar de paz interior. Saiba que você pode retornar a este estado sempre que precisar de calma e serenidade.', volume: 0.4 }
        ]
      },
      relaxation: {
        'Relaxamento Muscular Progressivo': [
          { time: 0, text: 'Vamos praticar o relaxamento muscular progressivo. Esta técnica ajuda a liberar tensão do corpo e mente. Sinta-se confortável e respire profundamente.', volume: 0.8 },
          { time: 3, text: 'Começaremos pelos pés. Tense os músculos dos pés por 5 segundos, sentindo a tensão se acumular...', volume: 0.7 },
          { time: 8, text: 'Agora relaxe completamente os pés. Sinta a diferença entre tensão e relaxamento. Deixe a tensão sair completamente.', volume: 0.6 },
          { time: 15, text: 'Continue com as panturrilhas. Tense os músculos das panturrilhas por 5 segundos...', volume: 0.6 },
          { time: 20, text: 'Relaxe as panturrilhas. Sinta o peso e a calma se espalhando pelos músculos.', volume: 0.5 },
          { time: 28, text: 'Agora as coxas. Tense os músculos das coxas por 5 segundos...', volume: 0.6 },
          { time: 33, text: 'Relaxe as coxas. Sinta como seu corpo se torna mais pesado e relaxado.', volume: 0.5 }
        ]
      }
    };
  }

  // Inicializar contexto de áudio com efeitos
  async init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Criar nós de ganho para controle de volume
      this.masterGain = this.audioContext.createGain();
      this.backgroundGain = this.audioContext.createGain();
      this.voiceGain = this.audioContext.createGain();
      this.effectsGain = this.audioContext.createGain();
      
      // Configurar volumes iniciais
      this.masterGain.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
      this.backgroundGain.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      this.voiceGain.gain.setValueAtTime(0.8, this.audioContext.currentTime);
      this.effectsGain.gain.setValueAtTime(0.5, this.audioContext.currentTime);
      
      // Conectar nós
      this.backgroundGain.connect(this.masterGain);
      this.voiceGain.connect(this.masterGain);
      this.effectsGain.connect(this.masterGain);
      this.masterGain.connect(this.audioContext.destination);
      
      this.isInitialized = true;
      console.log('AudioManager inicializado com sucesso - Sistema de áudio avançado ativo');
    } catch (error) {
      console.error('Erro ao inicializar AudioManager:', error);
    }
  }

  // Métodos para gerenciar cache de áudio
  async loadAudioToCache(url, type = 'audio') {
    try {
      if (this.audioCache.has(url)) {
        return this.audioCache.get(url);
      }

      // Limpar cache se estiver cheio
      if (this.audioCache.size >= this.cacheSize) {
        const firstKey = this.audioCache.keys().next().value;
        this.audioCache.delete(firstKey);
      }

      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
      
      this.audioCache.set(url, audioBuffer);
      console.log(`Áudio carregado no cache: ${url}`);
      
      return audioBuffer;
    } catch (error) {
      console.warn(`Erro ao carregar áudio no cache: ${url}`, error);
      return null;
    }
  }

  getCachedAudio(url) {
    return this.audioCache.get(url);
  }

  clearAudioCache() {
    this.audioCache.clear();
    console.log('Cache de áudio limpo');
  }

  getCacheStats() {
    return {
      size: this.audioCache.size,
      maxSize: this.cacheSize,
      urls: Array.from(this.audioCache.keys())
    };
  }

  // Sistema de monitoramento de performance
  getPerformanceStats() {
    return {
      isInitialized: this.isInitialized,
      audioContextState: this.audioContext?.state || 'not_created',
      cacheStats: this.getCacheStats(),
      currentVolume: this.volume,
      isAudioEnabled: this.isAudioEnabled,
      activeAudio: {
        background: !!this.backgroundAudio,
        guide: !!this.guideAudio,
        breathing: !!this.breathingAudio,
        meditation: !!this.meditationAudio
      }
    };
  }

  // Otimizar performance do áudio
  optimizePerformance() {
    try {
      // Limpar cache se muito grande
      if (this.audioCache.size > this.cacheSize * 0.8) {
        const keysToRemove = Array.from(this.audioCache.keys()).slice(0, Math.floor(this.cacheSize * 0.3));
        keysToRemove.forEach(key => this.audioCache.delete(key));
        console.log('Cache otimizado para melhor performance');
      }

      // Verificar estado do contexto de áudio
      if (this.audioContext && this.audioContext.state === 'suspended') {
        this.audioContext.resume();
        console.log('Contexto de áudio retomado');
      }

      return true;
    } catch (error) {
      console.warn('Erro na otimização de performance:', error);
      return false;
    }
  }

  // Tocar som de fundo relaxante com qualidade melhorada e cache
  async playBackgroundSound(soundType = 'nature') {
    if (!this.isAudioEnabled) return;

    try {
      // Parar som anterior se existir
      this.stopBackgroundSound();

      const sound = this.relaxingSounds[soundType];
      if (!sound) {
        console.warn(`Som ${soundType} não encontrado`);
        return;
      }

      // Verificar se o áudio está em cache
      let audioBuffer = this.getCachedAudio(sound.url);
      
      if (!audioBuffer) {
        // Carregar no cache se não estiver
        audioBuffer = await this.loadAudioToCache(sound.url);
      }

      if (audioBuffer && this.audioContext) {
        // Usar AudioBufferSourceNode para melhor performance
        const source = this.audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.loop = true;
        
        // Aplicar filtros para suavizar o som
        const lowpassFilter = this.audioContext.createBiquadFilter();
        const highpassFilter = this.audioContext.createBiquadFilter();
        
        // Configurar filtros para som mais suave
        lowpassFilter.type = 'lowpass';
        lowpassFilter.frequency.setValueAtTime(2000, this.audioContext.currentTime);
        lowpassFilter.Q.setValueAtTime(0.5, this.audioContext.currentTime);
        
        highpassFilter.type = 'highpass';
        highpassFilter.frequency.setValueAtTime(100, this.audioContext.currentTime);
        highpassFilter.Q.setValueAtTime(0.5, this.audioContext.currentTime);
        
        // Conectar filtros
        source.connect(highpassFilter);
        highpassFilter.connect(lowpassFilter);
        lowpassFilter.connect(this.backgroundGain);
        
        // Armazenar referência para poder parar depois
        this.backgroundAudio = source;
        
        source.start();
        console.log(`Tocando som de fundo com cache: ${sound.name}`);
      } else {
        // Fallback para método original se cache falhar
        this.backgroundAudio = new Audio();
        this.backgroundAudio.loop = true;
        this.backgroundAudio.volume = 0.3;
        
        this.backgroundAudio.addEventListener('canplaythrough', () => {
          console.log(`Som carregado (fallback): ${sound.name}`);
        });
        
        this.backgroundAudio.addEventListener('error', (e) => {
          console.error(`Erro ao carregar som ${soundType}:`, e);
          this.generateSyntheticSound(soundType);
        });
        
        this.backgroundAudio.src = sound.url;
        await this.backgroundAudio.play();
        console.log(`Tocando som de fundo (fallback): ${sound.name}`);
      }
    } catch (error) {
      console.error('Erro ao tocar som de fundo:', error);
      // Fallback: gerar som sintético
      this.generateSyntheticSound(soundType);
    }
  }

  // Gerar som sintético como fallback
  generateSyntheticSound(soundType) {
    if (!this.audioContext) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();
      
      // Configurar baseado no tipo de som
      let frequency = 432; // Frequência harmônica padrão
      
      switch (soundType) {
        case 'nature':
          frequency = 432;
          break;
        case 'rain':
          frequency = 396;
          break;
        case 'waves':
          frequency = 528;
          break;
        case 'forest':
          frequency = 396;
          break;
        case 'meditation':
          frequency = 432;
          break;
        default:
          frequency = 432;
      }
      
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = 'sine';
      
      // Configurar envelope
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.5);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 10);
      
      // Configurar filtro
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.audioContext.currentTime);
      filter.Q.setValueAtTime(0.3, this.audioContext.currentTime);
      
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.backgroundGain);
      
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + 10);
      
      console.log(`Gerado som sintético para: ${soundType}`);
    } catch (error) {
      console.error('Erro ao gerar som sintético:', error);
    }
  }

  // Parar som de fundo
  stopBackgroundSound() {
    if (this.backgroundAudio) {
      if (this.backgroundAudio.stop) {
        // Para AudioBufferSourceNode
        this.backgroundAudio.stop();
      } else {
        // Para HTML5 Audio
        this.backgroundAudio.pause();
        this.backgroundAudio.currentTime = 0;
      }
      this.backgroundAudio = null;
      console.log('Som de fundo parado');
    }
  }

  // Tocar guia auditivo melhorado para exercício
  async playExerciseGuide(exerciseTitle, duration) {
    if (!this.isAudioEnabled) return;

    try {
      // Encontrar guia apropriado
      let guide = null;
      for (const category in this.exerciseGuides) {
        if (this.exerciseGuides[category][exerciseTitle]) {
          guide = this.exerciseGuides[category][exerciseTitle];
          break;
        }
      }

      if (!guide) {
        console.warn(`Guia auditivo não encontrado para: ${exerciseTitle}`);
        return;
      }

      // Parar guia anterior se existir
      if (this.guideAudio) {
        this.guideAudio.pause();
        this.guideAudio = null;
      }

      // Programar falas baseado no tempo com volumes dinâmicos
      guide.forEach(({ time, text, volume }) => {
        if (time < duration * 60) { // Converter para segundos
          setTimeout(() => {
            this.speakText(text, volume);
          }, time * 1000);
        }
      });

    } catch (error) {
      console.error('Erro ao tocar guia auditivo:', error);
    }
  }

  // Tocar som de respiração sincronizado e natural
  async playBreathingSound(breathingType, isInhale) {
    if (!this.isAudioEnabled || !this.audioContext) return;

    try {
      // Parar som anterior se existir
      if (this.breathingAudio) {
        this.breathingAudio.pause();
        this.breathingAudio = null;
      }

      // Criar som de respiração natural usando Web Audio API
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();

      // Configurar filtro para som mais natural
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.audioContext.currentTime);
      filter.Q.setValueAtTime(0.3, this.audioContext.currentTime);

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.effectsGain);

      // Configurar som baseado no tipo de respiração
      const currentTime = this.audioContext.currentTime;
      
      if (isInhale) {
        // Som suave e crescente para inspiração
        oscillator.frequency.setValueAtTime(180, currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(320, currentTime + 4);
        
        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.2, currentTime + 0.3);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + 4);
        
        oscillator.type = 'sine';
        oscillator.start();
        oscillator.stop(currentTime + 4);
      } else {
        // Som suave e decrescente para expiração
        oscillator.frequency.setValueAtTime(320, currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(180, currentTime + 8);
        
        gainNode.gain.setValueAtTime(this.volume * 0.2, currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + 8);
        
        oscillator.type = 'sine';
        oscillator.start();
        oscillator.stop(currentTime + 8);
      }

    } catch (error) {
      console.error('Erro ao tocar som de respiração:', error);
    }
  }

  // Tocar som de meditação sincronizado com animações
  async playMeditationSound(meditationType = 'start', duration = 2.0) {
    if (!this.isAudioEnabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();

      // Configurar filtro para som de meditação
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, this.audioContext.currentTime);
      filter.Q.setValueAtTime(0.2, this.audioContext.currentTime);

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.effectsGain);

      const currentTime = this.audioContext.currentTime;
      
      if (meditationType === 'start') {
        // Som de início de meditação - frequência harmônica 432Hz
        oscillator.frequency.setValueAtTime(432, currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(528, currentTime + duration);
        
        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, currentTime + 0.5);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + duration);
      } else if (meditationType === 'end') {
        // Som de fim de meditação - frequência harmônica 528Hz
        oscillator.frequency.setValueAtTime(528, currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(432, currentTime + duration);
        
        gainNode.gain.setValueAtTime(this.volume * 0.4, currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + duration);
      }

      oscillator.type = 'sine';
      oscillator.start();
      oscillator.stop(currentTime + duration);

    } catch (error) {
      console.error('Erro ao tocar som de meditação:', error);
    }
  }

  // Tocar som de interface (botões, hover, etc.)
  async playInterfaceSound(soundType) {
    if (!this.isAudioEnabled || !this.audioContext) return;

    try {
      const sound = this.interfaceSounds[soundType];
      if (!sound) {
        console.warn(`Som de interface ${soundType} não encontrado`);
        return;
      }

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();

      // Configurar filtro baseado no tipo de som
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, this.audioContext.currentTime);
      filter.Q.setValueAtTime(0.5, this.audioContext.currentTime);

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.effectsGain);

      const currentTime = this.audioContext.currentTime;
      
      // Configurar som baseado no tipo
      switch (sound.type) {
        case 'click':
          oscillator.frequency.setValueAtTime(sound.frequency, currentTime);
          gainNode.gain.setValueAtTime(this.volume * 0.3, currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + sound.duration);
          break;
          
        case 'hover':
          oscillator.frequency.setValueAtTime(sound.frequency, currentTime);
          gainNode.gain.setValueAtTime(this.volume * 0.1, currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + sound.duration);
          break;
          
        case 'meditation':
          oscillator.frequency.setValueAtTime(sound.frequency, currentTime);
          gainNode.gain.setValueAtTime(0, currentTime);
          gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, currentTime + 0.2);
          gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + sound.duration);
          break;
          
        case 'success':
          oscillator.frequency.setValueAtTime(sound.frequency, currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(sound.frequency * 1.5, currentTime + sound.duration);
          gainNode.gain.setValueAtTime(this.volume * 0.3, currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + sound.duration);
          break;
          
        case 'transition':
          oscillator.frequency.setValueAtTime(sound.frequency, currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(sound.frequency * 0.8, currentTime + sound.duration);
          gainNode.gain.setValueAtTime(this.volume * 0.2, currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + sound.duration);
          break;
      }

      oscillator.type = 'sine';
      oscillator.start();
      oscillator.stop(currentTime + sound.duration);

    } catch (error) {
      console.error('Erro ao tocar som de interface:', error);
    }
  }

  // Falar texto usando Web Speech API com aprimoramentos de IA
  async speakText(text, volume = 0.7) {
    if (!this.isAudioEnabled || !window.speechSynthesis) return;

    try {
      // Tentar usar sistema de aprimoramento se disponível
      if (typeof window.voiceEnhancer !== 'undefined') {
        const voiceEnhancer = window.voiceEnhancer;
        
        // Inicializar sistema de aprimoramento se necessário
        if (!voiceEnhancer.audioContext) {
          await voiceEnhancer.init();
        }

        // Obter perfil baseado na localização do usuário
        const locationInfo = voiceEnhancer.getUserLocationInfo();
        const profileToUse = locationInfo.profile || 'natural';
        
        console.log(`Usando perfil de voz: ${profileToUse} (${locationInfo.accent})`);

        // Usar sistema de aprimoramento de IA para voz mais natural
        return voiceEnhancer.speakEnhancedText(text, {
          volume: this.volume * volume,
          profile: profileToUse,
          onStart: () => console.log(`Voz aprimorada iniciada com sotaque ${locationInfo.accent}`),
          onEnd: () => console.log('Voz aprimorada finalizada'),
          onError: (error) => console.error('Erro na voz aprimorada:', error)
        });
      } else {
        // Fallback para método melhorado se voiceEnhancer não estiver disponível
        this.speakTextFallback(text, volume);
      }

    } catch (error) {
      console.error('Erro ao falar texto aprimorado:', error);
      
      // Fallback para método original se houver erro
      this.speakTextFallback(text, volume);
    }
  }

  // Método fallback para compatibilidade
  speakTextFallback(text, volume = 0.7) {
    if (!this.isAudioEnabled || !window.speechSynthesis) return;

    try {
      // Cancelar fala anterior
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.75; // Mais lento para clareza
      utterance.pitch = 0.9; // Tom mais suave
      utterance.volume = this.volume * volume;

      // Selecionar a melhor voz disponível
      const voices = window.speechSynthesis.getVoices();
      
      // Priorizar vozes brasileiras femininas
      let selectedVoice = voices.find(voice => 
        voice.lang === 'pt-BR' && 
        (voice.name.includes('female') || voice.name.includes('Maria') || voice.name.includes('Ana'))
      );
      
      // Se não encontrar voz brasileira feminina, procurar qualquer voz brasileira
      if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.lang === 'pt-BR');
      }
      
      // Se não encontrar voz brasileira, procurar voz portuguesa
      if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.lang === 'pt-PT');
      }
      
      // Se ainda não encontrar, usar a primeira voz disponível
      if (!selectedVoice && voices.length > 0) {
        selectedVoice = voices[0];
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        console.log(`Usando voz fallback: ${selectedVoice.name} (${selectedVoice.lang})`);
      }

      // Adicionar pausas naturais para melhor compreensão
      const textWithPauses = text
        .replace(/\./g, '... ')
        .replace(/,/g, ', ')
        .replace(/:/g, ': ');

      utterance.text = textWithPauses;

      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('Erro ao falar texto (fallback):', error);
    }
  }

  // Tocar som de conclusão melhorado
  async playCompletionSound() {
    if (!this.isAudioEnabled) return;

    try {
      // Usar som de interface para conclusão
      await this.playInterfaceSound('progressComplete');
    } catch (error) {
      console.error('Erro ao tocar som de conclusão:', error);
    }
  }

  // Tocar som de transição melhorado
  async playTransitionSound() {
    if (!this.isAudioEnabled) return;

    try {
      // Usar som de interface para transição
      await this.playInterfaceSound('transition');
    } catch (error) {
      console.error('Erro ao tocar som de transição:', error);
    }
  }

  // Configurar volume com controle granular
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
    }
  }

  // Configurar volume de fundo separadamente
  setBackgroundVolume(volume) {
    if (this.backgroundGain) {
      this.backgroundGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    }
  }

  // Configurar volume de voz separadamente
  setVoiceVolume(volume) {
    if (this.voiceGain) {
      this.voiceGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    }
  }

  // Configurar volume de efeitos separadamente
  setEffectsVolume(volume) {
    if (this.effectsGain) {
      this.effectsGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    }
  }

  // Habilitar/desabilitar áudio
  setAudioEnabled(enabled) {
    this.isAudioEnabled = enabled;
    
    if (!enabled) {
      this.stopAllAudio();
    }
  }

  // Parar todos os áudios
  stopAllAudio() {
    this.stopBackgroundSound();
    
    if (this.guideAudio) {
      this.guideAudio.pause();
      this.guideAudio = null;
    }
    
    if (this.breathingAudio) {
      this.breathingAudio.pause();
      this.breathingAudio = null;
    }
    
    if (this.meditationAudio) {
      this.meditationAudio.pause();
      this.meditationAudio = null;
    }
    
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  // Obter lista de sons disponíveis
  getAvailableSounds() {
    return Object.keys(this.relaxingSounds).map(key => ({
      id: key,
      ...this.relaxingSounds[key]
    }));
  }

  // Obter lista de sons de interface
  getInterfaceSounds() {
    return Object.keys(this.interfaceSounds).map(key => ({
      id: key,
      ...this.interfaceSounds[key]
    }));
  }

  // Verificar se áudio está habilitado
  isAudioSupported() {
    return !!(window.AudioContext || window.webkitAudioContext);
  }

  // Métodos de conveniência para sons específicos
  playButtonClick() {
    return this.playInterfaceSound('buttonClick');
  }

  playButtonHover() {
    return this.playInterfaceSound('buttonHover');
  }

  playMeditationStart() {
    return this.playMeditationSound('start', 2.0);
  }

  playMeditationEnd() {
    return this.playMeditationSound('end', 3.0);
  }
}

// Instância singleton
const audioManager = new AudioManager();

export default audioManager; 