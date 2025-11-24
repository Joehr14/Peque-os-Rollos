import React from 'react';
import { AgeGroup } from '../types';
import { User, BookOpen, Star, Smile } from 'lucide-react';

interface AgeSelectorProps {
  onSelect: (age: AgeGroup) => void;
}

const AgeSelector: React.FC<AgeSelectorProps> = ({ onSelect }) => {
  const options = [
    {
      age: AgeGroup.Toddler,
      label: 'Bebés (2-4)',
      icon: <Smile className="w-8 h-8 text-pink-500" />,
      desc: 'Palabras simples y amor',
      color: 'bg-pink-100 hover:bg-pink-200 border-pink-300'
    },
    {
      age: AgeGroup.Young,
      label: 'Pequeñines (5-7)',
      icon: <Star className="w-8 h-8 text-yellow-500" />,
      desc: 'Historias simples y colorear',
      color: 'bg-yellow-100 hover:bg-yellow-200 border-yellow-300'
    },
    {
      age: AgeGroup.Middle,
      label: 'Exploradores (8-11)',
      icon: <BookOpen className="w-8 h-8 text-blue-500" />,
      desc: 'Aventuras y personajes',
      color: 'bg-blue-100 hover:bg-blue-200 border-blue-300'
    },
    {
      age: AgeGroup.Teen,
      label: 'Jóvenes (12-15)',
      icon: <User className="w-8 h-8 text-purple-500" />,
      desc: 'Doctrina y aplicación',
      color: 'bg-purple-100 hover:bg-purple-200 border-purple-300'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-4">Pequeños Rollos</h1>
          <p className="text-xl text-slate-600">Elige tu edad para comenzar la aventura</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {options.map((opt) => (
            <button
              key={opt.age}
              onClick={() => onSelect(opt.age)}
              className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl flex flex-col items-center text-center h-full ${opt.color}`}
            >
              <div className="mb-4 bg-white p-4 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                {opt.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{opt.label}</h3>
              <p className="text-slate-600 text-sm">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgeSelector;