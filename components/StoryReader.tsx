import React from 'react';
import { BookOpen } from 'lucide-react';
import { LessonContent } from '../types';

interface StoryReaderProps {
  lesson: LessonContent;
}

const StoryReader: React.FC<StoryReaderProps> = ({ lesson }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title Card / Hero Image */}
      <div className="bg-skybrand-500 text-white rounded-2xl shadow-lg relative overflow-hidden">
        
        {lesson.illustrationUrl ? (
          <div className="relative h-64 md:h-80 w-full">
             <img 
               src={lesson.illustrationUrl} 
               alt={lesson.storyTitle} 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-2 text-white shadow-sm">{lesson.storyTitle}</h2>
                <div className="flex items-center gap-2 text-skybrand-100">
                  <BookOpen size={18} />
                  <span className="font-medium">{lesson.scriptureReference}</span>
                </div>
             </div>
          </div>
        ) : (
          <div className="p-8 relative">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">{lesson.storyTitle}</h2>
              <div className="flex items-center gap-2 text-skybrand-100">
                <BookOpen size={18} />
                <span className="font-medium">{lesson.scriptureReference}</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
              <BookOpen size={200} />
            </div>
          </div>
        )}
      </div>

      {/* Main Story Content */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="prose prose-lg prose-slate max-w-none">
          {lesson.storyText.split('\n').map((paragraph, idx) => (
             paragraph.trim() && <p key={idx} className="mb-4 leading-relaxed text-slate-700">{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Discussion Points */}
      <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl">
        <h3 className="text-orange-800 font-bold text-lg mb-4">Hablemos de ello</h3>
        <ul className="space-y-3">
          {lesson.discussionPoints.map((point, i) => (
            <li key={i} className="flex gap-3 text-orange-900">
              <span className="bg-orange-200 text-orange-800 w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold shrink-0">
                {i + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Craft Idea */}
       <div className="bg-purple-50 border border-purple-100 p-6 rounded-2xl">
        <h3 className="text-purple-800 font-bold text-lg mb-2">Idea para actividad: {lesson.craftIdea}</h3>
      </div>
    </div>
  );
};

export default StoryReader;