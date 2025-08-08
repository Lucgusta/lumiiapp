import React, { useState, useEffect } from 'react';
import MoodTracker from '../components/MoodTracker';
import MoodChart from '../components/MoodChart';
import { getStorageData, saveMoodEntry } from '../utils/storage';

export default function Diario() {
  const [entries, setEntries] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = () => {
    const data = getStorageData();
    setEntries(data.entries);
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
  };

  const handleSaveEntry = () => {
    if (selectedMood === null) {
      alert('Por favor, selecione como você está se sentindo primeiro.');
      return;
    }

    const entry = {
      id: Date.now(),
      mood: selectedMood,
      note: currentNote,
      timestamp: new Date().toISOString()
    };

    saveMoodEntry(entry);
    setCurrentNote('');
    setSelectedMood(null);
    loadEntries();
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMoodEmoji = (mood) => {
    switch (mood) {
      case 3: return '😊';
      case 2: return '😐';
      case 1: return '😔';
      default: return '😐';
    }
  };

  const getMoodText = (mood) => {
    switch (mood) {
      case 3: return 'Muito feliz';
      case 2: return 'Normal';
      case 1: return 'Triste';
      default: return 'Normal';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 pb-20">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          📝 Seu Diário
        </h1>
        <p className="text-gray-600">
          Registre seus pensamentos e sentimentos
        </p>
      </div>

      {/* Nova Entrada */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg animate-fade-in">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Como você está se sentindo hoje?
        </h2>
        
        <div className="mb-4">
          <MoodTracker onMoodSelect={handleMoodSelect} />
          {selectedMood !== null && (
            <p className="text-center text-sm text-gray-600 mt-2">
              Selecionado: {getMoodEmoji(selectedMood)} {getMoodText(selectedMood)}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quer compartilhar algo mais?
          </label>
          <textarea
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
            placeholder="Escreva sobre seu dia, sentimentos, ou qualquer coisa que queira registrar..."
            className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={4}
          />
        </div>

        <button
          onClick={handleSaveEntry}
          disabled={selectedMood === null}
          className={`w-full py-3 rounded-xl font-medium transition-all duration-200 ${
            selectedMood === null
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600 hover:scale-105'
          }`}
        >
          Salvar Entrada
        </button>
      </div>

      {/* Gráfico de Humor */}
      {entries.length > 0 && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg animate-slide-up">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📊 Seu Humor ao Longo do Tempo
          </h2>
          <MoodChart entries={entries} />
        </div>
      )}

      {/* Histórico de Entradas */}
      {entries.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📚 Histórico de Entradas
          </h2>
          
          <div className="space-y-4">
            {entries.slice(0, 10).map((entry) => (
              <div
                key={entry.id}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
                    <span className="font-medium text-gray-800">
                      {getMoodText(entry.mood)}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(entry.timestamp)}
                  </span>
                </div>
                
                {entry.note && (
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {entry.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          {entries.length > 10 && (
            <p className="text-center text-sm text-gray-500 mt-4">
              Mostrando as 10 entradas mais recentes de {entries.length} total
            </p>
          )}
        </div>
      )}

      {/* Mensagem quando não há entradas */}
      {entries.length === 0 && (
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg animate-fade-in">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Nenhuma entrada ainda
          </h3>
          <p className="text-gray-600">
            Comece registrando como você está se sentindo hoje!
          </p>
        </div>
      )}
    </div>
  );
} 