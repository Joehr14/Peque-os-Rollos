import React, { useState, useEffect } from 'react';
import { RefreshCw, Eye, EyeOff } from 'lucide-react';

interface MemoryGameProps {
  verse: string;
  reference: string;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ verse, reference }) => {
  const [words, setWords] = useState<{ text: string; hidden: boolean }[]>([]);
  const [difficulty, setDifficulty] = useState(0); // 0 = all shown, 1 = 30% hidden, 2 = 60% hidden, 3 = all hidden

  useEffect(() => {
    // Split verse into words, keeping punctuation attached
    const splitWords = verse.split(' ').map(w => ({ text: w, hidden: false }));
    setWords(splitWords);
    setDifficulty(0);
  }, [verse]);

  const hideRandomWords = () => {
    setDifficulty(prev => {
      const nextLevel = Math.min(prev + 1, 3);
      const newWords = [...words];
      const totalWords = newWords.length;
      
      let percentageToHide = 0;
      if (nextLevel === 1) percentageToHide = 0.3;
      if (nextLevel === 2) percentageToHide = 0.6;
      if (nextLevel === 3) percentageToHide = 1.0;

      // Reset
      newWords.forEach(w => w.hidden = false);

      const countToHide = Math.floor(totalWords * percentageToHide);
      const indices = Array.from({ length: totalWords }, (_, i) => i);
      
      // Shuffle indices
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }

      // Hide selected indices
      for (let i = 0; i < countToHide; i++) {
        newWords[indices[i]].hidden = true;
      }

      setWords(newWords);
      return nextLevel;
    });
  };

  const reset = () => {
    setDifficulty(0);
    setWords(words.map(w => ({ ...w, hidden: false })));
  };

  return (
    <div className="bg-brand-50 rounded-xl p-8 border border-brand-200">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-brand-800">Memoriza el Texto</h3>
        <div className="flex gap-2">
          <button 
            onClick={reset}
            className="p-2 text-brand-600 hover:bg-brand-100 rounded-full transition"
            title="Reiniciar"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      <div className="text-2xl md:text-3xl font-display text-center leading-relaxed mb-8 min-h-[150px] flex items-center justify-center flex-wrap gap-2">
        {words.map((word, i) => (
          <span 
            key={i} 
            className={`transition-all duration-300 px-1 rounded ${word.hidden ? 'bg-brand-200 text-transparent select-none' : 'text-slate-800'}`}
          >
            {word.text}
          </span>
        ))}
      </div>
      
      <p className="text-center font-bold text-slate-500 mb-8">— {reference}</p>

      <div className="flex justify-center">
        <button
          onClick={hideRandomWords}
          disabled={difficulty >= 3}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white transition shadow-lg ${
            difficulty >= 3 
            ? 'bg-slate-400 cursor-not-allowed' 
            : 'bg-brand-500 hover:bg-brand-600 shadow-brand-200'
          }`}
        >
          {difficulty === 0 && <><Eye size={20} /> Empezar a Memorizar</>}
          {difficulty > 0 && difficulty < 3 && <><EyeOff size={20} /> Ocultar más palabras</>}
          {difficulty >= 3 && '¡Todo oculto! ¿Puedes decirlo?'}
        </button>
      </div>
      
      <p className="text-center text-sm text-brand-400 mt-4">
        Nivel {difficulty} / 3
      </p>
    </div>
  );
};

export default MemoryGame;