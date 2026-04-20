import { motion } from 'motion/react';
import { BookOpen, Database, Code2, ChevronRight, Lightbulb } from 'lucide-react';
import { lessons } from '../lessons/data';
import { Category } from '../types';

interface Props {
  currentLessonId: string;
  onLessonSelect: (id: string) => void;
}

export default function Sidebar({ currentLessonId, onLessonSelect }: Props) {
  const categories: Category[] = ['Basics', 'Data Structures'];

  return (
    <aside className="w-64 h-full flex flex-col bg-slate-50/50 border-r border-slate-100 flex-shrink-0">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200/50">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-sans text-xl font-bold tracking-tight text-slate-900">PyVisual</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 scrollbar-hide">
        {categories.map((cat) => (
          <div key={cat} className="space-y-4">
            <div className="px-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{cat}</span>
            </div>

            <nav className="space-y-1">
              {lessons
                .filter((l) => l.category === cat)
                .map((lesson) => {
                  const isActive = lesson.id === currentLessonId;
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => onLessonSelect(lesson.id)}
                      className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 relative ${
                        isActive 
                          ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/50' 
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-base">
                          {lesson.category === 'Basics' ? '⚡' : '📦'}
                        </span>
                        <span className="text-sm font-semibold tracking-tight">{lesson.title}</span>
                      </div>
                      {isActive && (
                        <motion.div
                          layoutId="active-indicator"
                          className="w-1.5 h-1.5 rounded-full bg-indigo-600"
                        />
                      )}
                    </button>
                  );
                })}
            </nav>
          </div>
        ))}
      </div>

      <div className="p-6 mt-auto border-t border-slate-100">
        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">Course Progress</span>
          </div>
          <div className="h-1.5 w-full bg-indigo-200 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '33.3%' }}
              className="h-full bg-indigo-600 rounded-full"
            />
          </div>
          <p className="text-[10px] text-indigo-600 mt-2 font-bold uppercase tracking-tight">Lesson 4 of 12</p>
        </div>
      </div>
    </aside>
  );
}
