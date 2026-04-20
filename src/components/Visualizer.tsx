import { motion, AnimatePresence } from 'motion/react';
import { VisualState } from '../types';
import { Lock, Hash, Layers } from 'lucide-react';

export default function Visualizer({ visuals }: { visuals: VisualState[] }) {
  return (
    <div className="flex flex-col gap-8 items-center justify-center min-h-[300px] p-8 bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden relative">
      <div className="absolute top-6 left-8 flex items-center gap-2">
        <span className="w-2 h-2 bg-indigo-500 rounded-full" />
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Memory Visualization</span>
      </div>

      <AnimatePresence mode="popLayout">
        {visuals.map((vis, idx) => (
          <motion.div
            key={`${vis.label}-${idx}`}
            layout
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="w-full max-w-md pt-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{vis.label}</span>
              {vis.type === 'tuple' && <Lock className="w-3 h-3 text-slate-400" />}
              {vis.type === 'set' && <Layers className="w-3 h-3 text-slate-400" />}
            </div>

            {renderVisual(vis)}
          </motion.div>
        ))}
      </AnimatePresence>
      {visuals.length === 0 && (
        <div className="text-slate-300 flex flex-col items-center gap-2">
          <Hash className="w-12 h-12 opacity-10" />
          <p className="text-[11px] font-bold uppercase tracking-widest">System Ready</p>
        </div>
      )}
    </div>
  );
}

function renderVisual(vis: VisualState) {
  switch (vis.type) {
    case 'variable':
      return (
        <motion.div 
          layout
          className="bg-white border border-slate-200 rounded-xl px-6 py-5 shadow-sm flex items-center justify-between"
          animate={vis.action === 'update' ? { scale: [1, 1.05, 1], borderColor: ['#e2e8f0', '#4f46e5', '#e2e8f0'] } : {}}
        >
          <span className="font-mono text-xl font-bold text-slate-900">{vis.data}</span>
          <span className="text-[10px] px-2 py-1 bg-slate-50 border border-slate-100 rounded text-slate-400 font-bold uppercase tracking-tighter">{typeof vis.data}</span>
        </motion.div>
      );

    case 'list':
    case 'tuple':
      return (
        <div className="flex flex-wrap gap-4 items-end">
          <AnimatePresence mode="popLayout">
            {(vis.data as any[]).map((item, i) => {
              const isActive = vis.highlightedIndices?.includes(i);
              return (
                <motion.div
                  key={`${item}-${i}`}
                  layout
                  initial={{ opacity: 0, scale: 0, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: 0,
                    borderColor: isActive ? '#4f46e5' : '#e2e8f0',
                    borderWidth: isActive ? 2 : 1,
                    color: isActive ? '#4f46e5' : '#1e293b'
                  }}
                  exit={{ opacity: 0, scale: 0, y: -10 }}
                  className={`w-20 h-24 bg-white border rounded-xl flex flex-col items-center justify-center shadow-sm relative transition-all duration-300`}
                >
                  <span className="text-2xl font-mono font-bold">{item}</span>
                  <p className="absolute -bottom-6 text-[10px] font-bold text-slate-400 font-mono italic">Index {i}</p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      );

    case 'dict':
      return (
        <div className="space-y-3">
          {Object.entries(vis.data).map(([key, val]) => (
            <motion.div
              key={key}
              layout
              className="flex items-center gap-3"
            >
              <div className="flex-1 bg-white border border-slate-200 px-4 py-3 rounded-xl font-mono text-sm font-bold text-slate-600 shadow-sm">
                "{key}"
              </div>
              <div className="text-indigo-400 font-bold">→</div>
              <div className="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-xl font-mono text-sm font-bold shadow-lg shadow-indigo-600/20">
                {String(val)}
              </div>
            </motion.div>
          ))}
        </div>
      );

    case 'set':
      return (
        <div className="flex flex-wrap justify-center">
          <AnimatePresence mode="popLayout">
            {(vis.data as any[]).map((item, i) => (
              <motion.div
                key={`${item}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  x: i * -8,
                }}
                className="w-20 h-20 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-lg shadow-slate-200/50 -ml-4 first:ml-0 border-r-2"
              >
                <span className="text-xl font-bold text-slate-800">{item}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      );

    case 'output':
      return (
        <motion.div
          layout
          className="bg-slate-900 text-indigo-300 p-5 rounded-2xl font-mono text-xs shadow-2xl border border-slate-800"
          animate={{ scale: [1, 1.02, 1] }}
        >
          <span className="text-slate-600 mr-2">$</span> {vis.data}
        </motion.div>
      );
  }
}
