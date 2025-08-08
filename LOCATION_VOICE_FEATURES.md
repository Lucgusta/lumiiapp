# 🌍 Sistema de Detecção de Localização e Sotaque

## Visão Geral

O sistema de detecção de localização e sotaque permite que a IA de voz utilize automaticamente o sotaque mais apropriado baseado no país de origem do usuário. Isso torna a experiência mais natural e familiar para usuários de diferentes regiões lusófonas e outros países.

## 🎯 Funcionalidades Principais

### 1. Detecção Automática de Localização
- **Geolocalização**: Usa a API de geolocalização do navegador para detectar a posição exata
- **Detecção por IP**: Fallback para detectar país baseado no endereço IP
- **Reverse Geocoding**: Converte coordenadas em informações de país/região

### 2. Perfis de Voz por País
- **Brasil (BR)**: Sotaque brasileiro com vozes pt-BR
- **Portugal (PT)**: Sotaque português com vozes pt-PT
- **Angola (AO)**: Sotaque angolano
- **Moçambique (MZ)**: Sotaque moçambicano
- **Cabo Verde (CV)**: Sotaque cabo-verdiano
- **Guiné-Bissau (GW)**: Sotaque guineense
- **São Tomé e Príncipe (ST)**: Sotaque são-tomense
- **Timor-Leste (TL)**: Sotaque timorense
- **Macau (MO)**: Sotaque macaense
- **Estados Unidos (US)**: Sotaque americano
- **Reino Unido (GB)**: Sotaque britânico

### 3. Configuração Manual
- Interface para selecionar país de origem
- Configuração de região específica
- Teste de voz com sotaque selecionado

## 🔧 Implementação Técnica

### Classe VoiceEnhancer

#### Propriedades de Localização
```javascript
this.userLocation = null;
this.userCountry = null;
this.userRegion = null;
this.locationDetected = false;
```

#### Perfis de Voz por País
```javascript
this.voiceProfiles = {
  'BR': {
    pitch: 0.9,
    rate: 0.75,
    volume: 0.8,
    emphasis: 1.1,
    pauseMultiplier: 1.2,
    accent: 'brasileiro',
    voicePreferences: ['pt-BR', 'pt-BR-x-ptb-local', 'pt-BR-x-ptb']
  },
  // ... outros países
};
```

### Métodos Principais

#### 1. Detecção de Localização
```javascript
async detectUserLocation() {
  // Tenta geolocalização primeiro
  // Fallback para detecção por IP
  // Aplica perfil de voz baseado na localização
}
```

#### 2. Seleção de Voz Inteligente
```javascript
selectBestVoice() {
  // Prioriza vozes baseadas na localização
  // Sistema de pontuação para seleção
  // Bônus para países lusófonos
}
```

#### 3. Configuração Manual
```javascript
setUserLocation(countryCode, region) {
  // Define localização manualmente
  // Salva no localStorage
  // Aplica perfil correspondente
}
```

## 🎨 Interface do Usuário

### Componente LocationVoiceControls

#### Funcionalidades
- **Exibição de Localização Atual**: Mostra país, região e sotaque detectados
- **Detecção Automática**: Botão para detectar localização automaticamente
- **Configuração Manual**: Dropdown para selecionar país e campo para região
- **Teste de Voz**: Botão para testar voz com sotaque configurado

#### Estados
- `locationInfo`: Informações de localização atual
- `selectedCountry`: País selecionado manualmente
- `selectedRegion`: Região selecionada manualmente
- `isLoading`: Estado de carregamento
- `message`: Mensagens de feedback

## 🔄 Fluxo de Funcionamento

### 1. Inicialização
```
1. Carrega configurações salvas do localStorage
2. Detecta localização automaticamente
3. Aplica perfil de voz correspondente
4. Seleciona melhor voz disponível
```

### 2. Detecção Automática
```
1. Tenta geolocalização do navegador
2. Se falhar, usa detecção por IP
3. Faz reverse geocoding para obter país/região
4. Aplica perfil de voz baseado na localização
```

### 3. Seleção de Voz
```
1. Obtém perfil de voz baseado na localização
2. Prioriza vozes do país detectado
3. Aplica bônus para países lusófonos
4. Seleciona voz com melhor pontuação
```

## 🌐 APIs Utilizadas

### 1. Geolocalização
- **navigator.geolocation**: API nativa do navegador
- **Configurações**: Baixa precisão, timeout de 10s

### 2. Reverse Geocoding
- **BigDataCloud**: API gratuita para conversão de coordenadas
- **Endpoint**: `https://api.bigdatacloud.net/data/reverse-geocode-client`

### 3. Detecção por IP
- **IPAPI**: API gratuita para detecção de país por IP
- **Endpoint**: `https://api.ipapi.com/api/check`

## 💾 Persistência de Dados

### localStorage
```javascript
// Chaves utilizadas
'userCountry': Código do país (ex: 'BR')
'userRegion': Nome da região (ex: 'São Paulo')
'voiceProfile': Perfil de voz ativo
```

### Carregamento
```javascript
loadSavedSettings() {
  // Carrega configurações salvas
  // Restaura estado anterior
  // Aplica perfil de voz
}
```

## 🎵 Integração com Sistema de Áudio

### AudioManager
```javascript
async speakText(text, volume = 0.7) {
  // Obtém perfil baseado na localização
  const locationInfo = voiceEnhancer.getUserLocationInfo();
  const profileToUse = locationInfo.profile || 'natural';
  
  // Usa voiceEnhancer com perfil localizado
  return voiceEnhancer.speakEnhancedText(text, {
    profile: profileToUse,
    // ... outras opções
  });
}
```

## 🔍 Sistema de Pontuação de Vozes

### Critérios de Seleção
1. **Preferência de Localização**: Pontuação baseada na ordem de preferência do país
2. **Voz Feminina**: +50 pontos para vozes femininas
3. **Qualidade Local**: +25 pontos para vozes locais
4. **Provedores**: +20 Google, +15 Microsoft, +10 Siri
5. **Correspondência de País**: +30 pontos para vozes do país detectado
6. **Países Lusófonos**: +40 pontos para vozes em português

### Exemplo de Pontuação
```
Voz pt-BR feminina do Google: 100 + 50 + 25 + 20 + 30 + 40 = 265 pontos
Voz pt-PT masculina local: 50 + 25 + 30 + 40 = 145 pontos
```

## 🚀 Como Usar

### 1. Detecção Automática
```javascript
// O sistema detecta automaticamente na inicialização
await voiceEnhancer.init();
```

### 2. Configuração Manual
```javascript
// Definir localização manualmente
voiceEnhancer.setUserLocation('BR', 'São Paulo');
```

### 3. Obter Informações
```javascript
// Obter informações de localização
const info = voiceEnhancer.getUserLocationInfo();
console.log(info.accent); // "brasileiro"
```

### 4. Interface do Usuário
```jsx
// Adicionar ao componente
<LocationVoiceControls />
```

## 🎯 Benefícios

### Para o Usuário
- **Experiência Natural**: Voz com sotaque familiar
- **Compreensão Melhorada**: Pronúncia adequada ao país
- **Personalização**: Configuração manual disponível
- **Transparência**: Informações claras sobre detecção

### Para o Sistema
- **Escalabilidade**: Suporte a múltiplos países
- **Flexibilidade**: Fallbacks robustos
- **Performance**: Cache de configurações
- **Manutenibilidade**: Código modular e documentado

## 🔮 Futuras Melhorias

### 1. Detecção de Dialeto
- Identificar variações regionais dentro do mesmo país
- Ajustar pronúncia para dialetos específicos

### 2. Aprendizado de Preferências
- Salvar preferências de voz do usuário
- Aprender com escolhas manuais

### 3. Suporte a Mais Idiomas
- Expandir para outros idiomas além do português
- Detectar idioma preferido do usuário

### 4. Integração com Configurações do Sistema
- Usar configurações de idioma do sistema operacional
- Sincronizar com preferências do navegador

## 🐛 Troubleshooting

### Problemas Comuns

#### 1. Localização Não Detectada
- Verificar permissões de geolocalização
- Testar conectividade com APIs externas
- Usar configuração manual como fallback

#### 2. Voz Não Apropriada
- Verificar disponibilidade de vozes no sistema
- Testar diferentes perfis de voz
- Configurar localização manualmente

#### 3. Erro de API
- Verificar conectividade com internet
- Implementar fallbacks robustos
- Logs detalhados para debugging

### Logs Úteis
```javascript
// Habilitar logs detalhados
console.log('Localização detectada:', locationInfo);
console.log('Voz selecionada:', bestVoice.name);
console.log('Perfil aplicado:', profileToUse);
```

## 📚 Referências

- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- [BigDataCloud API](https://www.bigdatacloud.com/geocoding-apis)
- [IPAPI](https://ipapi.com/)

---

**Desenvolvido para o projeto Lumii - Mente em Dia**  
*Sistema de saúde mental com IA avançada* 