import { motion, AnimatePresence } from 'motion/react';
import { Play, SkipForward, RotateCcw, AlertCircle } from 'lucide-react';
import { ExecutionStep } from '../types';

interface Props {
  code: string;
  steps: ExecutionStep[];
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  isAutoPlaying: boolean;
  onToggleAutoPlay: () => void;
}

export default function CodeSimulator({
  code,
  steps,
  currentStepIndex,
  onStepChange,
  isAutoPlaying,
  onToggleAutoPlay,
}: Props) {
  const currentStep = steps[currentStepIndex];
  const lines = code.split('\n');

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl transition-all border border-slate-800">
      {/* Header / Controls */}
      <div className="h-10 bg-slate-800 flex items-center px-4 justify-between border-b border-slate-700/50">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">main.py</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onStepChange(0)}
            className="p-1.5 text-slate-500 hover:text-white transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={onToggleAutoPlay}
            className={`flex items-center gap-1.5 px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-[10px] text-white font-bold transition-all shadow-lg shadow-indigo-600/20 ${
              isAutoPlaying ? 'animate-pulse' : ''
            }`}
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>{isAutoPlaying ? 'AUTOPLAYING' : 'RUN CODE'}</span>
          </button>

          <button
            onClick={() => onStepChange(Math.min(currentStepIndex + 1, steps.length - 1))}
            disabled={currentStepIndex === steps.length - 1}
            className="p-1.5 text-slate-500 hover:text-white disabled:opacity-20 transition-colors"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="flex-1 p-5 font-mono text-xs leading-relaxed overflow-y-auto relative bg-slate-900/50">
        {lines.map((lineText, idx) => {
          const isCurrent = currentStep?.line === idx + 1;
          return (
            <div 
              key={idx} 
              className={`flex gap-6 px-4 py-0.5 rounded transition-all duration-300 relative ${
                isCurrent ? 'bg-indigo-900/40 text-indigo-200' : 'text-slate-400'
              }`}
            >
              <div className="w-4 text-right select-none opacity-20 text-[10px]">{idx + 1}</div>
              <div className="flex-1 break-all whitespace-pre-wrap">
                {lineText.includes('"') || lineText.includes("'") ? (
                  lineText.split(/(['"].*?['"])/).map((part, i) => 
                    part.startsWith('"') || part.startsWith("'") 
                      ? <span key={i} className="text-emerald-400 font-semibold">{part}</span> 
                      : part
                  )
                ) : lineText || ' '}
              </div>
              {isCurrent && (
                <motion.div
                  layoutId="active-line-indicator"
                  className="absolute left-[-1px] top-0 bottom-0 w-0.5 bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.5)]"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Logic / Step Explanation */}
      <AnimatePresence mode="wait">
        {currentStep && (
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 bg-slate-950/30 border-t border-slate-800"
          >
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center shrink-0">
                <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                {currentStep.explanation}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini Output Tray */}
      <div className="h-10 bg-black/50 border-t border-slate-800 flex items-center px-6 font-mono text-[10px]">
        <span className="text-slate-600">$</span>
        <div className="flex items-center gap-2 ml-3 overflow-x-auto whitespace-nowrap">
          {currentStep?.output.map((out, i) => (
            <span key={i} className="text-slate-300">
              {i > 0 && ", "}{out}
            </span>
          ))}
          {!currentStep?.output.length && <span className="text-slate-600 italic">ready...</span>}
          {isAutoPlaying && <motion.div animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity }} className="ml-1 w-2 h-3 bg-indigo-500" />}
        </div>
      </div>
    </div>
  );
}
