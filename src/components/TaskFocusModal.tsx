import { Task } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, Check, RotateCcw, Clock } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { addFocusTimeMs } from '@/lib/stats';

interface TaskFocusModalProps {
  task: Task | null;
  onClose: () => void;
  onComplete: (id: string) => void;
  onReturnToPool: (id: string) => void;
}

export function TaskFocusModal({ task, onClose, onComplete, onReturnToPool }: TaskFocusModalProps) {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const segmentStartRef = useRef<number | null>(null);

  // Accumulate wall-clock time while the focus timer is in the "running" state (DEEP IN FOCUS).
  useEffect(() => {
    if (!task) return;
    if (!isTimerRunning) return;
    segmentStartRef.current = Date.now();
    return () => {
      const start = segmentStartRef.current;
      if (start != null) {
        addFocusTimeMs(Date.now() - start);
        segmentStartRef.current = null;
      }
    };
  }, [isTimerRunning, task]);

  if (!task) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        className="fixed inset-0 z-50 flex flex-col max-w-md mx-auto safe-pt safe-pb overflow-hidden"
      >
        <div className="absolute inset-0 bg-canvas z-0">
          <motion.div 
            animate={{ 
              scale: isTimerRunning ? [1, 1.3, 1] : 1,
              opacity: isTimerRunning ? [0.15, 0.3, 0.15] : 0.1
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,150vw)] h-[min(600px,150vw)] bg-[var(--color-aura-pink)] blur-[100px] rounded-full" 
          />
        </div>

        <AnimatePresence>
          {!isTimerRunning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative z-10 flex items-center px-4 sm:px-6 py-3 sm:py-4"
            >
              <button 
                onClick={onClose}
                className="p-3 rounded-full glass-dark text-white/70 transition-all hover:scale-110 border border-white/10"
              >
                <ArrowLeft size={24} strokeWidth={1.5} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isTimerRunning ? 0.72 : 1,
            y: 0,
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`relative z-10 px-5 sm:px-6 flex-shrink-0 text-center flex flex-col justify-center ${isTimerRunning ? 'mt-20 sm:mt-32 min-h-[48px] sm:min-h-[56px]' : 'mt-8 sm:mt-12 min-h-[64px] sm:min-h-[80px]'}`}
        >
          <h2
            className={`font-sans leading-snug tracking-tight font-light text-white transition-all duration-300 break-words ${
              isTimerRunning ? 'text-xl sm:text-2xl' : 'text-[clamp(1.5rem,5.5vw,2.25rem)]'
            }`}
          >
            {task.content}
          </h2>
        </motion.div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center mt-4 sm:mt-8 mb-6 sm:mb-12">
          <div className="relative">
            <motion.div 
              animate={{
                scale: isTimerRunning ? [1.1, 1.4, 1.1] : [0.8, 0.9, 0.8],
                opacity: isTimerRunning ? [0.2, 0.4, 0.2] : 0.1,
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-[var(--color-aura-pink)] blur-[80px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <motion.div 
              animate={{
                scale: isTimerRunning ? [1, 1.3, 1] : [0.6, 0.7, 0.6],
                opacity: isTimerRunning ? [0.2, 0.5, 0.2] : 0.05,
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-[var(--color-aura-pink)] blur-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full glass-card flex items-center justify-center text-white cursor-pointer border border-white/20"
            >
              {isTimerRunning ? (
                <Pause size={48} strokeWidth={1} className="text-white sm:hidden" />
              ) : (
                <Play size={48} className="ml-2 text-white sm:hidden" strokeWidth={1} />
              )}
              {isTimerRunning ? (
                <Pause size={56} strokeWidth={1} className="text-white hidden sm:block" />
              ) : (
                <Play size={56} className="ml-2 text-white hidden sm:block" strokeWidth={1} />
              )}
            </motion.div>
          </div>
          
          <p className="mt-12 sm:mt-20 text-xs sm:text-sm font-dotted text-white/60 tracking-widest uppercase">
            {isTimerRunning ? "DEEP IN FOCUS..." : "REST FOR A MOMENT"}
          </p>
        </div>

        <div className="relative z-10 px-5 sm:px-8 pb-6 sm:pb-10 flex flex-col mt-auto min-h-[90px] sm:min-h-[100px] justify-end">
          <AnimatePresence mode="popLayout">
            {isTimerRunning ? (
              <motion.div
                key="done-btn"
                initial={{ opacity: 0, height: 0, scale: 0.9 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-14 sm:h-16 rounded-full glass-card flex items-center justify-center gap-3 text-base sm:text-lg font-sans font-light text-white border border-white/20"
                  onClick={() => {
                    onComplete(task.id);
                    onClose();
                  }}
                >
                  <Check size={22} strokeWidth={2} className="text-[var(--color-aura-pink)]" />
                  Done
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="paused-actions"
                initial={{ opacity: 0, height: 0, scale: 0.9 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden flex flex-col gap-2 sm:gap-3"
              >
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-12 sm:h-14 rounded-full flex items-center justify-center gap-3 text-base font-sans font-light text-white/70 hover:text-white transition-colors border border-white/20"
                  onClick={onClose}
                >
                  <Clock size={20} strokeWidth={1.5} />
                  Later
                </motion.button>
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-14 sm:h-16 rounded-full flex items-center justify-center gap-3 text-base font-sans font-light text-white/60 hover:text-white transition-colors"
                  onClick={() => {
                    onReturnToPool(task.id);
                    onClose();
                  }}
                >
                  <RotateCcw size={20} strokeWidth={1.5} />
                  Return to Pool
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
