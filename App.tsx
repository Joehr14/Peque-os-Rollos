import React, { useState, useEffect } from 'react';
import AgeSelector from './components/AgeSelector';
import StoryReader from './components/StoryReader';
import Quiz from './components/Quiz';
import PrintableActivity from './components/PrintableActivity';
import MemoryGame from './components/MemoryGame';
import { AgeGroup, LessonContent } from './types';
import { generateLesson } from './services/geminiService';
import { TOPICS, INITIAL_TOPIC } from './constants';
import { BookOpen, Scroll, Puzzle, Printer, ChevronLeft, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
  const [currentTopic, setCurrentTopic] = useState<string>(INITIAL_TOPIC);
  const [lesson, setLesson] = useState<LessonContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'story' | 'quiz' | 'print' | 'memory'>('story');

  // Load lesson when age group or topic changes
  useEffect(() => {
    if (ageGroup) {
      loadLesson(currentTopic, ageGroup);
    }
  }, [ageGroup, currentTopic]);

  const loadLesson = async (topic: string, age: AgeGroup) => {
    setLoading(true);
    setError(null);
    setLesson(null); // Clear previous lesson
    try {
      const data = await generateLesson(topic, age);
      setLesson(data);
    } catch (err) {
      setError("No pudimos cargar la lección. Por favor revisa tu conexión e inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleAgeSelect = (age: AgeGroup) => {
    setAgeGroup(age);
  };

  if (!ageGroup) {
    return <AgeSelector onSelect={handleAgeSelect} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar - Hidden on print */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 print:hidden">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setAgeGroup(null)}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition"
              title="Cambiar edad"
            >
              <ChevronLeft />
            </button>
            <span className="font-display font-bold text-xl text-brand-600 hidden md:block">Pequeños Rollos</span>
            {ageGroup && (
               <span className="text-xs font-bold px-2 py-1 bg-brand-100 text-brand-700 rounded-md">
                 Edad {ageGroup}
               </span>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-[200px] md:max-w-md">
             <select 
               value={currentTopic}
               onChange={(e) => {
                 setCurrentTopic(e.target.value);
                 setActiveTab('story');
               }}
               className="bg-slate-100 border-none text-sm rounded-lg p-2 font-medium text-slate-700 cursor-pointer focus:ring-2 focus:ring-brand-500 outline-none"
             >
               {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
             </select>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 max-w-5xl mx-auto w-full">
        {loading && (
          <div className="flex flex-col items-center justify-center h-64 animate-pulse">
            <Loader2 className="w-12 h-12 text-brand-500 animate-spin mb-4" />
            <p className="text-slate-500 font-medium">Escribiendo tu lección...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 text-center">
            <p>{error}</p>
            <button 
              onClick={() => loadLesson(currentTopic, ageGroup)}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Intentar de nuevo
            </button>
          </div>
        )}

        {!loading && !error && lesson && (
          <div className="animate-fade-in">
            {/* Tabs - Hidden on print */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 print:hidden">
              <button
                onClick={() => setActiveTab('story')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition whitespace-nowrap ${activeTab === 'story' ? 'bg-brand-500 text-white shadow-lg shadow-brand-200' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
              >
                <BookOpen size={18} /> Historia
              </button>
              <button
                onClick={() => setActiveTab('memory')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition whitespace-nowrap ${activeTab === 'memory' ? 'bg-purple-500 text-white shadow-lg shadow-purple-200' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
              >
                <Scroll size={18} /> Texto de Memoria
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition whitespace-nowrap ${activeTab === 'quiz' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
              >
                <Puzzle size={18} /> Cuestionario
              </button>
              <button
                onClick={() => setActiveTab('print')}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition whitespace-nowrap ${activeTab === 'print' ? 'bg-slate-800 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
              >
                <Printer size={18} /> Imprimir Actividad
              </button>
            </div>

            {/* View Render */}
            <div className="min-h-[400px]">
              {activeTab === 'story' && <StoryReader lesson={lesson} />}
              {activeTab === 'memory' && <MemoryGame verse={lesson.memoryVerse} reference={lesson.memoryVerseReference} />}
              {activeTab === 'quiz' && (
                <div className="max-w-2xl mx-auto">
                   <Quiz 
                     questions={lesson.quiz} 
                     onComplete={(score) => console.log("Quiz done", score)} 
                   />
                </div>
              )}
              {activeTab === 'print' && <PrintableActivity lesson={lesson} />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;