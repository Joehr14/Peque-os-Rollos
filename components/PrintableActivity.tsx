import React from 'react';
import { LessonContent } from '../types';
import { Printer } from 'lucide-react';

interface PrintableActivityProps {
  lesson: LessonContent;
}

const PrintableActivity: React.FC<PrintableActivityProps> = ({ lesson }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      {/* Control Bar - Hidden when printing */}
      <div className="mb-6 flex justify-end print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition shadow-lg font-bold"
        >
          <Printer size={18} />
          Imprimir Hoja de Actividad
        </button>
      </div>

      {/* Printable Sheet Area - A4 Ratio approx */}
      <div className="bg-white p-8 md:p-12 shadow-sm print:shadow-none print:p-8 max-w-[21cm] mx-auto min-h-[29.7cm] relative border-8 border-double border-slate-200 print:border-4 print:border-slate-800 box-border overflow-hidden">
        
        {/* Decorative Corners */}
        <div className="absolute top-4 left-4 w-16 h-16 pointer-events-none text-slate-300 print:text-slate-800">
           <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
             <path d="M5,95 L5,5 Q5,5 40,5 M5,40 Q5,5 95,5" />
             <circle cx="20" cy="20" r="5" />
           </svg>
        </div>
        <div className="absolute top-4 right-4 w-16 h-16 pointer-events-none text-slate-300 print:text-slate-800 transform rotate-90">
           <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
             <path d="M5,95 L5,5 Q5,5 40,5 M5,40 Q5,5 95,5" />
             <circle cx="20" cy="20" r="5" />
           </svg>
        </div>
        <div className="absolute bottom-4 left-4 w-16 h-16 pointer-events-none text-slate-300 print:text-slate-800 transform -rotate-90">
           <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
             <path d="M5,95 L5,5 Q5,5 40,5 M5,40 Q5,5 95,5" />
             <circle cx="20" cy="20" r="5" />
           </svg>
        </div>
        <div className="absolute bottom-4 right-4 w-16 h-16 pointer-events-none text-slate-300 print:text-slate-800 transform rotate-180">
           <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
             <path d="M5,95 L5,5 Q5,5 40,5 M5,40 Q5,5 95,5" />
             <circle cx="20" cy="20" r="5" />
           </svg>
        </div>

        {/* Header */}
        <div className="text-center mb-10 relative z-10 pt-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-2 border-b-2 border-slate-800 inline-block pb-1 px-4">
            {lesson.topic}
          </h1>
          <p className="text-xl text-slate-600 font-display font-bold mt-1">{lesson.scriptureReference}</p>
        </div>

        <div className="flex justify-end mb-6 relative z-10">
           <div className="border-b-2 border-slate-400 w-48 text-right pr-2 text-slate-400 text-sm font-bold uppercase pb-1">Nombre</div>
        </div>

        {/* Drawing Area */}
        <div className="mb-10 relative z-10 px-4">
          <div className="bg-white border-4 border-slate-800 rounded-xl h-80 relative flex items-center justify-center p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] print:shadow-none">
             <div className="absolute -top-4 bg-white px-4 border-2 border-slate-800 rounded-full font-bold text-slate-800 text-sm tracking-wider">
               DIBUJA Y COLOREA
             </div>
             <div className="absolute inset-2 border-2 border-dashed border-slate-200 pointer-events-none rounded-lg"></div>
             <p className="text-center text-slate-400 italic max-w-md font-display text-lg">
               {lesson.coloringPrompt}
             </p>
          </div>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative z-10 px-4">
          {/* Memory Verse Card */}
          <div className="border-4 border-slate-800 rounded-xl p-6 relative flex flex-col items-center justify-center text-center bg-slate-50 print:bg-white print:border-slate-800">
             {/* Decorative 'rivets' */}
             <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-slate-800"></div>
             <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-slate-800"></div>
             <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-slate-800"></div>
             <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-slate-800"></div>

            <h3 className="font-display font-bold text-lg mb-4 text-slate-800 underline decoration-2 underline-offset-4">TEXTO DE MEMORIA</h3>
            <p className="text-xl font-display leading-relaxed text-slate-800 mb-3 italic">
              "{lesson.memoryVerse}"
            </p>
            <p className="font-bold text-slate-600">— {lesson.memoryVerseReference}</p>
          </div>

          {/* Questions */}
          <div className="space-y-6">
             <div className="flex items-center gap-2 mb-2">
               <div className="bg-slate-800 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs">?</div>
               <h3 className="font-bold text-slate-800 uppercase tracking-wide">Preguntas</h3>
             </div>
             {lesson.coloringQuestions.map((q, i) => (
               <div key={i} className="relative">
                 <p className="font-bold text-slate-800 mb-6 text-sm md:text-base leading-snug">{i + 1}. {q}</p>
                 <div className="h-px bg-slate-300 w-full mb-6 print:border-b print:border-slate-400 print:h-0"></div>
                 <div className="h-px bg-slate-300 w-full print:border-b print:border-slate-400 print:h-0"></div>
               </div>
             ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-6 border-t-2 border-slate-800 flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-widest px-4">
           <span className="flex items-center gap-2">
             <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
             Estudio Bíblico Pequeños Rollos
           </span>
           <span>jw.org</span>
        </div>

      </div>
    </div>
  );
};

export default PrintableActivity;