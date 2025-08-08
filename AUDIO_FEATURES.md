# Recursos de Áudio - Mente em Dia Lumii

## Visão Geral

O sistema de áudio foi implementado para tornar os exercícios mais intuitivos e interativos, proporcionando uma experiência sensorial completa que combina estímulos visuais e auditivos. **Agora com sons mais naturais, ambientes mais suaves e sincronização perfeita com botões e meditação!**

## Componentes Principais

### 1. AudioManager (`src/utils/audioManager.js`)

Sistema centralizado para gerenciamento de todos os recursos de áudio:

#### Funcionalidades:
- **Sons Relaxantes de Fundo**: Natureza, chuva, ondas do mar, floresta, ruído branco, meditação
- **Guias Auditivos**: Instruções faladas sincronizadas com exercícios
- **Sons de Respiração**: Frequências naturais que acompanham o ritmo respiratório
- **Sons de Interface**: Botões, hover, transições e conclusões
- **Sons de Meditação**: Harmônicos sincronizados com animações
- **Controle Granular de Volume**: Ajuste individual para master, fundo, voz e efeitos
- **Filtros de Áudio**: Lowpass e highpass para sons mais naturais e suaves
- **Web Speech API**: Síntese de voz para guias auditivos
- **Web Audio API**: Geração de sons dinâmicos em tempo real

#### Métodos Principais:
```javascript
// Inicializar sistema de áudio
await audioManager.init();

// Tocar som de fundo
await audioManager.playBackgroundSound('nature');

// Tocar guia auditivo
await audioManager.playExerciseGuide('Respiração 4-7-8', 5);

// Tocar som de respiração
await audioManager.playBreathingSound('4-7-8', true); // inspiração
await audioManager.playBreathingSound('4-7-8', false); // expiração

// Configurar volume
audioManager.setVolume(0.7);

// Controle granular de volume
audioManager.setBackgroundVolume(0.3);
audioManager.setVoiceVolume(0.8);
audioManager.setEffectsVolume(0.5);

// Sons de interface
audioManager.playInterfaceSound('buttonClick');
audioManager.playInterfaceSound('hover');
audioManager.playInterfaceSound('transition');

// Sons de meditação
audioManager.playMeditationSound('start');
audioManager.playMeditationSound('end');

// Habilitar/desabilitar áudio
audioManager.setAudioEnabled(true);
```

### 2. AudioControls (`src/components/AudioControls.js`)

Interface de usuário para controle de áudio:

#### Recursos:
- **Toggle de Áudio**: Habilitar/desabilitar sistema de áudio
- **Controle de Volume Master**: Slider para ajustar volume geral (0-100%)
- **Controle Granular**: Sliders separados para fundo, voz e efeitos
- **Seleção de Som**: Botões para escolher som de fundo
- **Preview de Som**: Testar e parar sons de fundo
- **Teste de Interface**: Botões para testar sons de botões e hover
- **Teste de Meditação**: Botões para testar sons de meditação
- **Dicas de Uso**: Orientações para melhor experiência

#### Props:
```javascript
<AudioControls
  onSoundChange={handleSoundChange}
  onVolumeChange={handleVolumeChange}
  onAudioToggle={handleAudioToggle}
  isAudioEnabled={true}
  currentVolume={0.7}
  selectedSound="nature"
/>
```

## Integração com Exercícios

### 1. ExerciseTimer

O timer de exercícios foi atualizado para incluir:

- **Inicialização Automática**: AudioManager é inicializado ao carregar
- **Sincronização de Áudio**: Sons começam automaticamente com o exercício
- **Guias Auditivos**: Instruções faladas aparecem nos momentos corretos
- **Sons de Conclusão**: Celebração ao finalizar exercício
- **Controles Integrados**: Interface de áudio disponível durante exercícios

### 2. ExerciseAnimations

As animações foram sincronizadas com sons:

- **Respiração 4-7-8**: 4s inspiração + 7s retenção + 8s expiração
- **Respiração Quadrada**: 4s inspiração + 4s retenção + 4s expiração + 4s retenção
- **Sons Sincronizados**: Frequências naturais que acompanham cada fase
- **Feedback Visual**: Animações expandem/contraem com o som
- **Meditação**: Fases de meditação com sons harmônicos (432Hz, 528Hz)
- **Partículas Flutuantes**: Elementos visuais com animação `float`
- **Fases de Meditação**: start, focus, deep, return com textos sincronizados

### 3. ExerciseCompletion

Tela de conclusão com sons de celebração:

- **Som de Conclusão**: Sino de celebração ao completar
- **Confete Visual**: Partículas animadas sincronizadas
- **Feedback Positivo**: Mensagens motivacionais

## Tipos de Sons Disponíveis

### Sons Relaxantes de Fundo:
1. **Natureza**: Sons ambientais da natureza (filtros suaves)
2. **Chuva**: Chuva suave e relaxante (lowpass filter)
3. **Ondas**: Ondas do mar em loop (highpass filter)
4. **Floresta**: Ambiente de floresta (filtros naturais)
5. **Ruído Branco**: Som neutro para foco (filtros suaves)
6. **Meditação**: Harmônicos relaxantes (432Hz base)

### Guias Auditivos por Exercício:

#### Respiração 4-7-8:
- "Vamos começar a respiração 4-7-8. Sente-se confortavelmente."
- "Inspire pelo nariz por 4 segundos..."
- "Segure a respiração por 7 segundos..."
- "Expire pela boca por 8 segundos..."
- "Repita o ciclo. Inspire por 4..."

#### Respiração Quadrada:
- "Vamos praticar a respiração quadrada. Inspire por 4 segundos..."
- "Segure por 4 segundos..."
- "Expire por 4 segundos..."
- "Segure por 4 segundos..."
- "Repita o ciclo..."

#### Meditação Mindfulness:
- "Encontre uma posição confortável e feche os olhos."
- "Foque na sua respiração natural..."
- "Observe os pensamentos sem julgá-los..."
- "Quando a mente divagar, volte ao foco na respiração..."
- "Mantenha-se presente no momento atual..."

#### Relaxamento Muscular Progressivo:
- "Vamos relaxar cada grupo muscular do corpo."
- "Tense os músculos dos pés por 5 segundos..."
- "Agora relaxe completamente..."
- "Continue com as panturrilhas..."
- "Progrida para as coxas..."

### Sons de Interface:
- **Button Click**: Som suave de clique (800Hz, 0.1s)
- **Hover**: Som de hover (600Hz, 0.05s)
- **Transition**: Transição suave (400Hz, 0.2s)
- **Progress Complete**: Conclusão celebrativa (1000Hz, 0.3s)

### Sons de Meditação:
- **Start**: Harmônico de início (432Hz, 2s)
- **End**: Harmônico de finalização (528Hz, 1.5s)

### Sons de Respiração:
- **Inspiração**: Frequência crescente (200Hz → 400Hz)
- **Expiração**: Frequência decrescente (400Hz → 200Hz)
- **Filtros**: Lowpass para sons mais naturais

## Configurações de Áudio

### Volume por Tipo:
- **Master Volume**: 70% (volume geral)
- **Som de Fundo**: 30% (sons ambientais suaves)
- **Guias Auditivos**: 80% (voz clara e audível)
- **Sons de Efeitos**: 50% (interface e respiração)
- **Sons de Meditação**: 40% (harmônicos sutis)

### Configurações de Voz:
- **Idioma**: Português Brasileiro (pt-BR)
- **Velocidade**: 0.8x (mais lenta para clareza)
- **Tom**: 1.0 (natural)
- **Voz Preferida**: Feminina (se disponível)

## Compatibilidade

### Navegadores Suportados:
- ✅ Chrome/Chromium (Web Audio API + Web Speech API)
- ✅ Firefox (Web Audio API + Web Speech API)
- ✅ Safari (Web Audio API + Web Speech API)
- ✅ Edge (Web Audio API + Web Speech API)

### Recursos Necessários:
- **Web Audio API**: Para sons de respiração
- **Web Speech API**: Para guias auditivos
- **Autoplay Policy**: Interação do usuário necessária

## Demonstração

Acesse `/animacoes` para testar todos os recursos de áudio:

- **Controles de Áudio**: Interface completa com controles granulares
- **Sons de Respiração**: Teste inspiração e expiração com filtros naturais
- **Sons de Interface**: Teste cliques, hover e transições
- **Sons de Meditação**: Teste harmônicos de início e fim
- **Sons de Fundo**: Teste todos os ambientes com filtros suaves
- **Sincronização**: Animações + sons em tempo real
- **Partículas Flutuantes**: Elementos visuais com animação `float`

## Melhores Práticas

### Para Usuários:
1. **Use Fones de Ouvido**: Melhor experiência e imersão
2. **Ajuste o Volume**: Use controles granulares para personalizar
3. **Teste os Sons**: Use a demonstração para encontrar sua preferência
4. **Ambiente Tranquilo**: Minimize distrações externas
5. **Sincronização**: Observe como sons e animações se alinham
6. **Sons Naturais**: Aproveite os filtros para sons mais suaves

### Para Desenvolvedores:
1. **Inicialização**: Sempre chame `audioManager.init()` antes de usar
2. **Cleanup**: Use `audioManager.stopAllAudio()` ao desmontar componentes
3. **Tratamento de Erros**: Verifique `audioManager.isAudioSupported()`
4. **Performance**: Evite múltiplas instâncias de áudio simultâneas

## Próximas Melhorias

- [x] **Sons mais naturais com filtros** ✅ **IMPLEMENTADO**
- [x] **Sons ambientes mais suaves** ✅ **IMPLEMENTADO**
- [x] **Sincronização com botões e meditação** ✅ **IMPLEMENTADO**
- [x] **Controle granular de volume** ✅ **IMPLEMENTADO**
- [x] **Sons de interface** ✅ **IMPLEMENTADO**
- [x] **Sons de meditação harmônicos** ✅ **IMPLEMENTADO**
- [ ] Mais tipos de sons relaxantes
- [ ] Guias auditivos para todos os exercícios
- [ ] Sons personalizáveis pelo usuário
- [ ] Integração com wearables para biofeedback
- [ ] Modo offline com sons pré-carregados
- [ ] Configurações de áudio persistentes
- [ ] Sons adaptativos baseados no humor do usuário

## Troubleshooting

### Problemas Comuns:

1. **Áudio não toca**:
   - Verifique se o áudio está habilitado
   - Interaja com a página primeiro (política de autoplay)
   - Verifique o volume do sistema

2. **Guias auditivos não funcionam**:
   - Verifique se o navegador suporta Web Speech API
   - Teste com diferentes vozes disponíveis

3. **Sons de respiração não sincronizam**:
   - Verifique se Web Audio API está disponível
   - Reinicie o exercício se necessário

4. **Performance lenta**:
   - Reduza o volume
   - Feche outras abas com áudio
   - Use fones de ouvido para melhor qualidade

## 🌟 **Melhorias Recentes Implementadas**

### **Sons Mais Naturais**
- **Filtros de Áudio**: Lowpass e highpass aplicados a todos os sons
- **Sons de Fundo**: Filtros suaves para ambientes mais naturais
- **Sons de Respiração**: Frequências com envelope natural
- **Sons de Interface**: Timbres mais suaves e agradáveis

### **Ambientes Mais Suaves**
- **Chuva**: Filtro lowpass para som mais suave
- **Ondas**: Filtro highpass para clareza natural
- **Floresta**: Filtros combinados para ambiente realista
- **Ruído Branco**: Suavizado para não ser intrusivo

### **Sincronização Perfeita**
- **Botões**: Sons de clique e hover em todos os botões
- **Meditação**: Harmônicos sincronizados com fases
- **Transições**: Sons de transição entre etapas
- **Animações**: Visual e áudio perfeitamente alinhados

### **Controle Granular**
- **Master Volume**: Controle geral do sistema
- **Background Volume**: Volume específico para sons de fundo
- **Voice Volume**: Volume para guias auditivos
- **Effects Volume**: Volume para sons de interface e respiração

### **Novos Recursos**
- **Sons de Meditação**: Harmônicos 432Hz e 528Hz
- **Partículas Flutuantes**: Elementos visuais animados
- **Fases de Meditação**: Textos sincronizados com sons
- **Teste de Interface**: Botões para testar todos os sons 