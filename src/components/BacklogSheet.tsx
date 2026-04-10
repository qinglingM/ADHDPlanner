import { Task } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, Trash2 } from 'lucide-react';

interface BacklogSheetProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  onAddToToday: (id: string) => void;
  onDelete: (id: string) => void;
}

export function BacklogSheet({ isOpen, onClose, tasks, onAddToToday, onDelete }: BacklogSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-white/20 z-40 backdrop-blur-[8px]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 h-[85vh] glass rounded-t-[40px] z-50 flex flex-col safe-pb max-w-md mx-auto shadow-elevated overflow-hidden"
          >
            {/* Drag Handle */}
            <div className="w-full flex justify-center py-5">
              <div className="w-14 h-1.5 rounded-full bg-[var(--color-ash)]/60" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-8 pb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-[170%] font-[var(--font-serif)] text-[var(--color-charcoal)] italic tracking-tight">Your Pool</h2>
                <div className="text-[var(--color-charcoal)] bg-[var(--color-aura-mint)]/40 px-3 py-1 rounded-full text-sm font-bold shadow-soft">
                  {tasks.length}
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2.5 rounded-full glass-dark text-[var(--color-stone)] transition-all hover:scale-110"
              >
                <X size={24} strokeWidth={2} />
              </button>
            </div>

            {/* Task List */}
            <div className="flex-1 overflow-y-auto px-6 pb-20 no-scrollbar">
              {tasks.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-10 opacity-70">
                  <div className="w-28 h-28 rounded-[40px] glass-dark flex items-center justify-center mb-8 shadow-soft animate-breathing">
                    <ArrowUp size={44} className="text-[var(--color-stone)]" strokeWidth={1} />
                  </div>
                  <p className="text-[120%] font-[var(--font-serif)] text-[var(--color-stone)] italic leading-relaxed">
                    Nothing here yet. Drop a thought from your home screen.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {tasks.map(task => (
                    <motion.div 
                      layout
                      key={task.id}
                      onClick={() => onAddToToday(task.id)}
                      className="group relative flex items-center justify-between glass-card rounded-[28px] px-7 py-6 shadow-glass hover:shadow-elevated transition-all duration-300 cursor-pointer active:scale-[0.98]"
                    >
                      <p className="text-lg font-[var(--font-serif)] text-[var(--color-charcoal)] flex-1 pr-6 leading-relaxed italic">
                        {task.content}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-[var(--color-aura-mint)] text-[var(--color-charcoal)] shadow-soft flex items-center justify-center">
                          <ArrowUp size={22} strokeWidth={2.5} />
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(task.id);
                          }}
                          className="w-11 h-11 rounded-full glass-dark text-[var(--color-stone)] shadow-soft flex items-center justify-center hover:bg-white/40 transition-colors"
                        >
                          <Trash2 size={20} strokeWidth={2} />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
