import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle, XCircle, ArrowRight, RefreshCcw } from 'lucide-react';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return; // Prevent changing answer
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === currentQuestion.correctIndex) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      onComplete(score + (selectedOption === currentQuestion.correctIndex ? 1 : 0));
    }
  };

  if (isFinished) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm text-center border border-slate-200">
        <div className="mb-4 flex justify-center">
          <div className="bg-brand-100 p-4 rounded-full">
             <CheckCircle className="w-12 h-12 text-brand-600" />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-2">¡Cuestionario Completado!</h3>
        <p className="text-slate-600 mb-6">Obtuviste {score} de {questions.length}</p>
        <button 
          onClick={() => {
            setIsFinished(false);
            setCurrentIndex(0);
            setScore(0);
          }}
          className="inline-flex items-center gap-2 bg-brand-500 text-white px-6 py-2 rounded-full font-bold hover:bg-brand-600 transition"
        >
          <RefreshCcw size={18} /> Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800">Pregunta {currentIndex + 1} de {questions.length}</h3>
        <span className="text-sm font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          Puntaje: {score}
        </span>
      </div>

      <p className="text-lg mb-6 text-slate-700">{currentQuestion.question}</p>

      <div className="space-y-3 mb-6">
        {currentQuestion.options.map((option, idx) => {
          let styles = "border-slate-200 hover:bg-slate-50";
          let icon = null;

          if (selectedOption !== null) {
            if (idx === currentQuestion.correctIndex) {
              styles = "border-green-500 bg-green-50 text-green-800";
              icon = <CheckCircle className="w-5 h-5 text-green-600" />;
            } else if (idx === selectedOption) {
              styles = "border-red-500 bg-red-50 text-red-800";
              icon = <XCircle className="w-5 h-5 text-red-600" />;
            } else {
              styles = "opacity-50 border-slate-200";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={selectedOption !== null}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all flex justify-between items-center ${styles}`}
            >
              <span>{option}</span>
              {icon}
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <div className="animate-fade-in">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
            <p className="text-blue-800 text-sm">
              <span className="font-bold block mb-1">Explicación:</span>
              {currentQuestion.explanation}
            </p>
          </div>
          <div className="flex justify-end">
            <button
              onClick={nextQuestion}
              className="flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-700 transition shadow-lg shadow-brand-200"
            >
              {currentIndex === questions.length - 1 ? 'Finalizar' : 'Siguiente Pregunta'}
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;