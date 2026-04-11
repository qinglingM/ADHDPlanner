import { Task } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, Trash2, ListPlus } from 'lucide-react';

interface BacklogSheetProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  onAddToToday: (id: string) => void;
  onDelete: (id: string) => void;
  onEmptyClick?: () => void;
}

export function BacklogSheet({ isOpen, onClose, tasks, onAddToToday, onDelete, onEmptyClick }: BacklogSheetProps) {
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
            className="fixed bottom-0 left-0 right-0 h-[85dvh] glass rounded-t-[32px] sm:rounded-t-[40px] z-50 flex flex-col safe-pb max-w-md mx-auto overflow-hidden"
          >
            {/* Drag Handle */}
            <div className="w-full flex justify-center py-5">
              <div className="w-14 h-1.5 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-8 pb-4 sm:pb-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <h2 className="text-2xl sm:text-3xl font-dotted text-white uppercase tracking-widest">POOL</h2>
                <div className="text-white bg-white/10 px-3 py-1 rounded-full text-sm font-bold border border-white/20">
                  {tasks.length}
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2.5 rounded-full glass-dark text-white/70 transition-all hover:scale-110 border border-white/10"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Task List */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 pb-20 no-scrollbar scroll-smooth-ios">
              {tasks.length === 0 ? (
                <div 
                  className={`h-full flex flex-col items-center justify-center text-center px-10 opacity-70 ${onEmptyClick ? 'cursor-pointer hover:opacity-100 transition-opacity' : ''}`}
                  onClick={onEmptyClick}
                >
                  <div className="w-22 h-22 sm:w-28 sm:h-28 rounded-full glass-dark flex items-center justify-center mb-6 sm:mb-8 animate-breathing border border-white/10 hover:bg-white/10 transition-colors">
                    <ListPlus size={36} className="text-white/60 sm:hidden" strokeWidth={1} />
                    <ListPlus size={44} className="text-white/60 hidden sm:block" strokeWidth={1} />
                  </div>
                  <p className="text-base sm:text-lg font-sans text-white/80 leading-relaxed font-light tracking-wide">
                    Nothing here yet. Tap to jot something down.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {tasks.map(task => (
                    <motion.div 
                      layout
                      key={task.id}
                      onClick={() => onAddToToday(task.id)}
                      className="group relative flex items-center justify-between glass-card rounded-full px-4 sm:px-6 py-3 sm:py-4 hover:bg-white/20 transition-all duration-300 cursor-pointer active:scale-[0.98] border border-white/20"
                    >
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-[1.5px] border-white/40 flex-shrink-0 mr-3 sm:mr-4" />
                      <p className="text-base sm:text-lg font-sans text-white/90 flex-1 pr-4 sm:pr-6 leading-tight tracking-wide font-light">
                        {task.content}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white text-[#121A16] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowUp size={20} strokeWidth={2} />
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(task.id);
                          }}
                          className="w-10 h-10 rounded-full glass-dark text-white/70 flex items-center justify-center hover:bg-red-500/20 transition-colors border border-white/10"
                        >
                          <Trash2 size={18} strokeWidth={1.5} />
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
