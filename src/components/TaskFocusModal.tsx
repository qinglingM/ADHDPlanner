import { Task } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, Check, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface TaskFocusModalProps {
  task: Task | null;
  onClose: () => void;
  onComplete: (id: string) => void;
  onReturnToPool: (id: string) => void;
}

export function TaskFocusModal({ task, onClose, onComplete, onReturnToPool }: TaskFocusModalProps) {
  const [isTimerRunning, setIsTimerRunning] = useState(false);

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
        {/* Immersive Background */}
        <div className="absolute inset-0 bg-[var(--color-canvas)] z-0">
          <motion.div 
            animate={{ 
              scale: isTimerRunning ? [1, 1.3, 1] : 1,
              opacity: isTimerRunning ? [0.1, 0.2, 0.1] : 0.05
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-aura-mint)] blur-[100px] rounded-full" 
          />
        </div>

        {/* Header */}
        <div className="relative z-10 flex items-center px-6 py-4">
          <button 
            onClick={onClose}
            className="p-3 rounded-full glass-dark text-[var(--color-stone)] transition-all hover:scale-110"
          >
            <ArrowLeft size={28} strokeWidth={1.5} />
          </button>
        </div>

        {/* Task Content */}
        <div className="relative z-10 px-10 mt-12 flex-shrink-0">
          <h2 className="text-[200%] font-[var(--font-serif)] text-[var(--color-charcoal)] leading-tight text-center italic tracking-tight">
            {task.content}
          </h2>
        </div>

        {/* Soft Focus Timer */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center mt-8 mb-12">
          {/* Breathing Multi-color Aura Glow */}
          <div className="relative">
            <motion.div 
              animate={{
                scale: isTimerRunning ? [1.1, 1.4, 1.1] : [1, 1.1, 1],
                opacity: isTimerRunning ? [0.4, 0.8, 0.4] : 0.2,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-80 h-80 rounded-full bg-[var(--color-aura-mint)] blur-[80px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <motion.div 
              animate={{
                scale: isTimerRunning ? [1, 1.3, 1] : 0.8,
                opacity: isTimerRunning ? [0.3, 0.6, 0.3] : 0.1,
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="w-64 h-64 rounded-full bg-[var(--color-aura-pink)] blur-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="relative z-10 w-32 h-32 rounded-full glass flex items-center justify-center text-[var(--color-charcoal)] cursor-pointer shadow-elevated"
            >
              {isTimerRunning ? (
                <Pause size={56} strokeWidth={1.5} className="text-[var(--color-aura-cyan)]" />
              ) : (
                <Play size={56} className="ml-2 text-[var(--color-aura-mint)]" strokeWidth={1.5} />
              )}
            </motion.div>
          </div>
          
          <p className="mt-20 text-[105%] font-[var(--font-serif)] text-[var(--color-stone)] italic tracking-widest uppercase text-xs">
            {isTimerRunning ? "Deep in focus..." : "Rest for a moment"}
          </p>
        </div>

        {/* Bottom Actions (Custom Glass Buttons) */}
        <div className="relative z-10 px-8 pb-10 flex flex-col gap-5 mt-auto">
          <motion.button 
            whileHover={{ y: -4, boxShadow: '0 16px 50px -8px rgba(64, 72, 74, 0.12)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full h-16 rounded-[32px] glass-card flex items-center justify-center gap-3 text-[125%] font-[var(--font-serif)] italic text-[var(--color-charcoal)] shadow-glass"
            onClick={() => {
              onComplete(task.id);
              onClose();
            }}
          >
            <Check size={24} strokeWidth={2.5} className="text-[var(--color-aura-mint)]" />
            Done
          </motion.button>
          
          <motion.button 
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full h-14 rounded-[32px] flex items-center justify-center gap-3 text-[110%] font-[var(--font-serif)] italic text-[var(--color-stone)] hover:text-[var(--color-charcoal)] transition-colors"
            onClick={() => {
              onReturnToPool(task.id);
              onClose();
            }}
          >
            <RotateCcw size={20} strokeWidth={2} />
            Return to Pool
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
