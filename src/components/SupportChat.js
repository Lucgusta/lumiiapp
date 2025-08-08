import React, { useState, useEffect, useRef } from 'react';

const SUPPORT_MESSAGES = [
  {
    id: 1,
    type: 'bot',
    text: 'Olá! Eu sou a Lumii, sua assistente virtual. Como posso te ajudar hoje? 😊',
    timestamp: new Date()
  }
];

const QUICK_REPLIES = [
  'Estou ansioso',
  'Preciso de exercícios',
  'Como usar o diário?',
  'Dicas de bem-estar',
  'Problemas de sono',
  'Autoestima baixa',
  'Estresse no trabalho',
  'Crise de pânico'
];

const BOT_RESPONSES = {
  'Estou ansioso': {
    text: 'Entendo como você se sente. A ansiedade é uma resposta natural do corpo. Vamos tentar algumas técnicas:\n\n1️⃣ **Respiração 4-7-8**: Inspire por 4s, segure por 7s, expire por 8s\n2️⃣ **Grounding**: Observe 5 coisas que pode ver, 4 que pode tocar, 3 sons, 2 cheiros, 1 sabor\n3️⃣ **Técnica do Gelo**: Segure um cubo de gelo e foque na sensação\n\nQue tal tentarmos um exercício de respiração? Vá até "Exercícios" e escolha "Respiração 4-7-8". 😌',
    suggestions: ['Ver exercícios de respiração', 'Técnicas de grounding', 'Como lidar com ansiedade']
  },
  'Preciso de exercícios': {
    text: 'Perfeito! Temos vários exercícios para você. Recomendo começar com:\n\n🧘 **Meditação Mindfulness** (10 min) - Para acalmar a mente\n🫁 **Respiração 4-7-8** (5 min) - Para ansiedade imediata\n💪 **Relaxamento Muscular** (8 min) - Para tensão corporal\n🙏 **Gratidão Guiada** (3 min) - Para bem-estar emocional\n\nQual você gostaria de tentar primeiro? Todos têm instruções passo a passo!',
    suggestions: ['Ver todos os exercícios', 'Exercícios para iniciantes', 'Como começar']
  },
  'Como usar o diário?': {
    text: 'O diário é um espaço seguro para você escrever seus pensamentos. Aqui estão algumas dicas:\n\n📝 **Escreva livremente** - Não há regras, seja você mesmo\n📅 **Faça regularmente** - Mesmo que seja só algumas linhas\n💭 **Reflita sobre o dia** - Como se sentiu, o que aconteceu\n📊 **Veja seus padrões** - O gráfico mostra como seu humor varia\n\nDica: Combine com o MoodTracker para ter um registro completo do seu bem-estar!',
    suggestions: ['Dicas para escrever', 'Como refletir melhor', 'Ver exemplos']
  },
  'Dicas de bem-estar': {
    text: 'Aqui estão algumas dicas poderosas para seu bem-estar:\n\n🌅 **Manhã**: Respire fundo 3 vezes antes de começar o dia\n💧 **Hidratação**: Beba água regularmente\n⏰ **Pausas**: Faça pausas de 5 min a cada hora\n🙏 **Gratidão**: Escreva 3 coisas pelas quais é grato\n👥 **Conexão**: Conecte-se com alguém querido\n😊 **Autoestima**: Diga algo gentil para si mesmo\n\nQual dessas você gostaria de praticar hoje?',
    suggestions: ['Mais dicas diárias', 'Rotina matinal', 'Cuidados com sono']
  },
  'Problemas de sono': {
    text: 'Dormir bem é fundamental para a saúde mental. Aqui estão estratégias eficazes:\n\n🌙 **Rotina do sono**:\n• Desligue telas 1h antes\n• Tome um chá calmante\n• Leia um livro leve\n• Mantenha o quarto fresco e escuro\n\n🫁 **Respiração para dormir**:\n• Deite-se confortavelmente\n• Inspire por 4s, segure por 7s, expire por 8s\n• Repita até adormecer\n\n💡 **Dica**: Não se preocupe se não dormir, apenas relaxe!',
    suggestions: ['Exercícios para dormir', 'Rotina noturna', 'Técnicas de relaxamento']
  },
  'Autoestima baixa': {
    text: 'Você merece se sentir bem consigo mesmo! Vamos trabalhar sua autoestima:\n\n💪 **Diário de Conquistas**:\n• Escreva 3 coisas que fez bem hoje\n• Celebre pequenos progressos\n• Releia conquistas antigas\n\n🤗 **Técnica do Espelho**:\n• Olhe-se no espelho\n• Diga algo gentil para si mesmo\n• Reconheça suas qualidades\n\n🌈 **Visualização Positiva**:\n• Imagine-se confiante\n• Visualize sucessos futuros\n• Sinta as emoções positivas\n\nLembre-se: você é único e valioso!',
    suggestions: ['Exercícios de autoestima', 'Como ser mais gentil consigo', 'Técnicas de autocompaixão']
  },
  'Estresse no trabalho': {
    text: 'O estresse no trabalho é muito comum. Vamos gerenciá-lo:\n\n⏰ **Pausas Regulares**:\n• Faça pausas de 5 min a cada 2h\n• Levante-se e alongue\n• Respire fundo 10 vezes\n\n📋 **Organização**:\n• Liste tarefas por prioridade\n• Comece pelas mais importantes\n• Celebre cada conclusão\n\n💧 **Técnica da Água**:\n• Lave as mãos com água morna\n• Sinta a temperatura\n• Observe o movimento\n\n💡 **Dica**: Estabeleça limites claros entre trabalho e vida pessoal!',
    suggestions: ['Técnicas de organização', 'Como fazer pausas', 'Gerenciamento de tempo']
  },
  'Crise de pânico': {
    text: 'Crise de pânico é assustadora, mas você vai passar por isso. Vamos acalmar:\n\n🫁 **Respiração Imediata**:\n• Inspire pelo nariz por 4 segundos\n• Segure por 4 segundos\n• Expire pela boca por 6 segundos\n• Repita até se sentir melhor\n\n👁️ **Grounding (5-4-3-2-1)**:\n• 5 coisas que pode ver\n• 4 que pode tocar\n• 3 sons que pode ouvir\n• 2 cheiros que pode sentir\n• 1 coisa que pode saborear\n\n❄️ **Técnica do Gelo**:\n• Pegue um cubo de gelo\n• Segure na palma da mão\n• Foque na sensação\n\n💙 **Lembre-se**: Isso vai passar. Você está seguro.',
    suggestions: ['Técnicas de emergência', 'Como prevenir crises', 'Buscar ajuda profissional']
  }
};

export default function SupportChat() {
  const [messages, setMessages] = useState(SUPPORT_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  function sendMessage(text) {
    if (!text.trim()) return;

    // Adicionar mensagem do usuário
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simular resposta do bot
    setTimeout(() => {
      const response = BOT_RESPONSES[text] || {
        text: 'Obrigada por compartilhar isso comigo. Lembre-se que você não está sozinho e que é normal ter altos e baixos. Que tal tentarmos um exercício para se sentir melhor? 💙\n\nPosso te ajudar com:\n• Exercícios de relaxamento\n• Técnicas de respiração\n• Dicas de bem-estar\n• Estratégias para diferentes situações',
        suggestions: ['Ver exercícios', 'Dicas de bem-estar', 'Como começar']
      };
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: response.text,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setSuggestions(response.suggestions || []);
      setIsTyping(false);
    }, 1500);
  }

  function handleQuickReply(text) {
    sendMessage(text);
  }

  function handleSuggestion(suggestion) {
    sendMessage(suggestion);
  }

  return (
    <div className="bg-surface rounded-lg shadow-sm border border-gray-100 h-96 flex flex-col">
      {/* Header */}
      <div className="bg-primary text-white p-4 rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-sm">🤖</span>
          </div>
          <div>
            <h3 className="font-semibold">Lumii Assistente</h3>
            <p className="text-xs opacity-90">Online agora - Aqui para você 24/7</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-primary'
              }`}
            >
              <div className="whitespace-pre-line text-sm">{message.text}</div>
              <p className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString('pt-BR', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-text-primary px-4 py-2 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-text-secondary mb-2">Sugestões:</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {suggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestion(suggestion)}
                className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Replies */}
      <div className="px-4 pb-2">
        <p className="text-xs text-text-secondary mb-2">Respostas rápidas:</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              onClick={() => handleQuickReply(reply)}
              className="text-xs bg-gray-100 text-text-primary px-3 py-1 rounded-full hover:bg-gray-200 transition-colors"
            >
              {reply}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputText)}
            placeholder="Digite sua mensagem..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            onClick={() => sendMessage(inputText)}
            disabled={!inputText.trim()}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
} 