import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowRight, Laptop, BookOpen, MessageSquare } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

import Sidebar from './components/Sidebar';
import CodeSimulator from './components/CodeSimulator';
import Visualizer from './components/Visualizer';
import AITutor from './components/AITutor';
import { lessons } from './lessons/data';

export default function App() {
  const [currentLessonId, setCurrentLessonId] = useState(lessons[0].id);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentLesson = lessons.find(l => l.id === currentLessonId)!;

  // Handle lesson change
  useEffect(() => {
    setCurrentStepIndex(0);
    setIsAutoPlaying(false);
  }, [currentLessonId]);

  // Autoplay logic
  useEffect(() => {
    if (isAutoPlaying) {
      autoplayTimerRef.current = setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev >= currentLesson.steps.length - 1) {
            setIsAutoPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);
    } else {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    }
    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [isAutoPlaying, currentLesson.steps.length]);

  const handleNextLesson = () => {
    const currentIndex = lessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex < lessons.length - 1) {
      setCurrentLessonId(lessons[currentIndex + 1].id);
    }
  };

  return (
    <div className="flex h-screen bg-white text-neutral-900 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentLessonId={currentLessonId} 
        onLessonSelect={setCurrentLessonId} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-white">
        {/* Top Header / Breadcrumb */}
        <header className="h-16 border-b border-slate-100 flex items-center justify-between px-8 z-10">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400 text-sm font-medium">Lessons</span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
            <span className="text-slate-400 text-sm font-medium">{currentLesson.category}</span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
            <h2 className="font-semibold text-slate-900">{currentLesson.title}</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Help</button>
            <button 
              onClick={handleNextLesson}
              className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2"
            >
              Next Lesson
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
          <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 p-8">
            
            {/* Left Column: Lesson Explanation */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <motion.div
                key={currentLesson.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <div className="prose prose-slate prose-sm max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-strong:text-slate-900">
                    <ReactMarkdown>{currentLesson.content}</ReactMarkdown>
                  </div>
                </div>

                <div>
                   <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex items-start gap-4">
                      <div className="p-2 bg-amber-200 rounded-lg shrink-0">
                        <MessageSquare className="w-4 h-4 text-amber-700" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-tight text-amber-800">AI Tutor Tip</span>
                        <p className="text-sm font-medium leading-snug text-amber-800/80 italic">
                          {currentLessonId === 'variables' ? "Think of a variable like a grocery bag. You can put things in, take them out, and even swap them!" : 
                           currentLessonId === 'lists' ? "Grocery lists are the perfect analogy — ordered, changeable, and items can repeat!" :
                           "Python follows your instructions exactly, line by line, just like a recipe."}
                        </p>
                      </div>
                   </div>
                </div>
              </motion.div>

              {/* Navigation Controls */}
              <div className="pt-4 flex items-center gap-4">
                <button 
                  disabled={lessons.findIndex(l => l.id === currentLessonId) === 0}
                  onClick={() => {
                    const idx = lessons.findIndex(l => l.id === currentLessonId);
                    setCurrentLessonId(lessons[idx - 1].id);
                  }}
                  className="flex-1 px-4 py-2 border border-slate-200 text-slate-500 rounded-xl text-xs font-bold hover:bg-slate-50 hover:text-slate-900 disabled:opacity-30 transition-all uppercase tracking-widest"
                >
                  PREVIOUS
                </button>
              </div>
            </div>

            {/* Right Column: Code & Visualizer */}
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
              {/* Visualizer - The main attraction */}
              <div className="flex-1 flex flex-col pt-0">
                <div className="flex items-center justify-between mb-4 px-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <h3 className="font-bold text-[11px] tracking-widest uppercase text-slate-400">Memory State</h3>
                  </div>
                </div>
                
                <div className="flex-1 min-h-[350px]">
                  <Visualizer visuals={currentLesson.steps[currentStepIndex]?.visuals || []} />
                </div>
              </div>

              {/* Code Simulation */}
              <div className="h-[280px]">
                <CodeSimulator 
                   code={currentLesson.code}
                   steps={currentLesson.steps}
                   currentStepIndex={currentStepIndex}
                   onStepChange={setCurrentStepIndex}
                   isAutoPlaying={isAutoPlaying}
                   onToggleAutoPlay={() => setIsAutoPlaying(!isAutoPlaying)}
                />
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* AI Tutor Floating Assistant */}
      <AITutor context={currentLesson.title} />

      {/* Page Transitions Overlay */}
      <AnimatePresence>
        <motion.div
           key={currentLessonId}
           initial={{ opacity: 1 }}
           animate={{ opacity: 0 }}
           transition={{ duration: 0.5 }}
           className="fixed inset-0 bg-white pointer-events-none z-50"
        />
      </AnimatePresence>
    </div>
  );
}
