"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '@/lib/types';
import { Leaf, Settings, RefreshCw, LayoutDashboard } from 'lucide-react';
import { ActivePlanCard } from '@/components/ActivePlanCard';
import { BacklogSheet } from '@/components/BacklogSheet';
import { TaskFocusModal } from '@/components/TaskFocusModal';
import { PourModeSheet } from '@/components/PourModeSheet';
import { useRouter } from 'next/navigation';
import { Toast, ToastMessage, ToastType } from '@/components/Toast';
import { recordCompletion, recordReset } from '@/lib/stats';

const HEALING_MESSAGES = [
  "Take a deep breath. Let's start again.",
  "Yesterday is cleared. Today is still yours.",
  "It's okay. Right now is a perfectly good time to begin.",
  "You chose to let go. That takes courage.",
  "Clean slate. No strings attached."
];

export default function HomeClient() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  
  // States
  const [isBacklogOpen, setBacklogOpen] = useState(false);
  const [isPourModeOpen, setPourModeOpen] = useState(false);
  const [focusedTask, setFocusedTask] = useState<Task | null>(null);
  const [healingMessage, setHealingMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  
  const MAX_PLANNER = 3;

  const showToast = useCallback((text: string, type: ToastType = 'info') => {
    setToast({ id: Date.now().toString(), text, type });
    
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      if (type === 'success') window.navigator.vibrate(15);
      else if (type === 'warning') window.navigator.vibrate([10, 50, 10]);
      else window.navigator.vibrate(10);
    }
  }, []);
  
  // Reset logic
  const [isResetting, setIsResetting] = useState(false);
  const [pressStartTime, setPressStartTime] = useState<number>(0);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Derived state
  const activeTasks = tasks.filter(t => t.status === 'active').sort((a, b) => a.sortOrder - b.sortOrder);
  const backlogTasks = tasks.filter(t => t.status === 'backlog').sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Overnight rollover: move all active tasks back to Pool on a new day
  useEffect(() => {
    const LAST_ACTIVE_DATE_KEY = 'planner_last_active_date';
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem(LAST_ACTIVE_DATE_KEY);
    
    if (lastDate && lastDate !== today) {
      setTasks(prev => {
        const hasActive = prev.some(t => t.status === 'active');
        if (!hasActive) return prev;
        return prev.map(t => 
          t.status === 'active' ? { ...t, status: 'backlog' as const } : t
        );
      });
    }
    
    localStorage.setItem(LAST_ACTIVE_DATE_KEY, today);
  }, []);

  // --- Handlers ---
  
  const handleCreateTask = (text: string) => {
    if (!text.trim()) return;
    
    const goesToPlanner = activeTasks.length < MAX_PLANNER;
    
    const newTask: Task = {
      id: `t-${Date.now()}`,
      content: text.trim(),
      status: goesToPlanner ? 'active' : 'backlog',
      creationSource: 'manual_input',
      createdAt: new Date().toISOString(),
      sortOrder: Date.now(),
    };
    
    setTasks(prev => [...prev, newTask]);
    setPourModeOpen(false);
    
    if (goesToPlanner) {
      showToast("Added to your plan. Let's go.", "success");
    } else {
      showToast("Plan is full — saved to your pool.", "info");
    }
  };

  const handleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) recordCompletion(task.content);
    setTasks(prev => prev.filter(t => t.id !== id));
    showToast("Well done! One less thing to worry about.", "success");
  };

  const handleReturnToPool = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'backlog' } : t
    ));
    showToast("Sent back to pool. No pressure.", "info");
  };

  const handleAddToToday = (id: string) => {
    if (activeTasks.length >= MAX_PLANNER) {
      showToast("Full plate! Focus on these 3 for now.", "warning");
      return;
    }
    
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'active', sortOrder: Date.now() } : t
    ));
    setBacklogOpen(false);
    showToast("Added to today's focus.", "success");
  };

  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    showToast("Task deleted. Let it go.", "info");
  };

  // The Absolution Reset
  const handleResetStart = () => {
    if (activeTasks.length === 0) return;
    
    setPressStartTime(Date.now());
    setIsResetting(true);
    resetTimerRef.current = setTimeout(() => {
      setTasks(prev => prev.map(t => 
        t.status === 'active' ? { ...t, status: 'backlog' } : t
      ));
      recordReset();
      
      const randomMsg = HEALING_MESSAGES[Math.floor(Math.random() * HEALING_MESSAGES.length)];
      setHealingMessage(randomMsg);
      setIsResetting(false);
      setPressStartTime(0);
      
      setTimeout(() => setHealingMessage(null), 3000);
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(40);
      }
    }, 800);
  };

  const handleResetCancel = () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setIsResetting(false);
    
    // If the press was too short (under 300ms), show a hint
    if (pressStartTime > 0 && Date.now() - pressStartTime < 300) {
      showToast("Press and hold to release tasks back to the pool.", "info");
    }
    setPressStartTime(0);
  };

  return (
    <main className="flex flex-col min-h-[100dvh] bg-canvas safe-pt safe-pb max-w-md mx-auto relative px-4 sm:px-6">
      <Toast toast={toast} onClose={() => setToast(null)} />
      
      {/* --- Top Header --- */}
      <div className="pt-6 sm:pt-8 pb-3 sm:pb-4 flex justify-between items-start">
        <div className="flex flex-col">
          <h1 className="text-[clamp(1.6rem,7vw,2rem)] font-sans text-white tracking-tight leading-tight">
            Forgiving <span className="font-bold">Planner</span>
          </h1>
        </div>
        <button 
          onClick={() => router.push('/settings')}
          className="p-3 rounded-full hover:bg-white/10 text-white/80 transition-colors"
        >
          <Settings size={22} />
        </button>
      </div>

      {/* --- Zone B: Focus Zone --- */}
      <div 
        className={`flex-1 flex flex-col pb-12 overflow-hidden relative ${activeTasks.length === 0 ? 'cursor-pointer' : ''}`}
        onClick={() => {
          if (activeTasks.length === 0) setPourModeOpen(true);
        }}
      >
          <AnimatePresence>
            {healingMessage && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none px-8 text-center"
              >
                <h2 className="text-2xl font-dotted text-white/90 leading-relaxed tracking-widest uppercase">
                  {healingMessage}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>

          {!healingMessage && (
            <div className="flex-1 flex flex-col justify-center w-full">
              {activeTasks.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center text-center opacity-80 pointer-events-none"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full glass flex items-center justify-center mb-6 sm:mb-8 animate-breathing border border-white/20">
                    <Leaf size={36} className="text-white/70 sm:hidden" strokeWidth={1} />
                    <Leaf size={40} className="text-white/70 hidden sm:block" strokeWidth={1} />
                  </div>
                  <p className="text-[clamp(1rem,4vw,1.3rem)] font-sans text-white/80 px-6 sm:px-8 leading-relaxed tracking-wide font-light">
                    Pull something up from below,<br />or drop something in.
                  </p>
                </motion.div>
              ) : (
                <div className="w-full flex flex-col items-center justify-center">
                  <ActivePlanCard
                    tasks={activeTasks}
                    onComplete={handleComplete}
                    onReturnToPool={handleReturnToPool}
                    onClick={setFocusedTask}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* --- Floating Action Bar --- */}
        <div className="px-2 sm:px-6 pb-6 sm:pb-8 pt-3 sm:pt-4 mt-auto">
          <div className="w-full flex justify-between items-center relative z-10 gap-3 sm:gap-0">
            <button 
              onClick={() => setBacklogOpen(true)}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-heavy flex items-center justify-center text-white border border-white/20 hover:bg-white/10 transition-colors overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/5" />
              <div className="flex flex-col gap-[3px] items-start w-5 relative z-10">
                <div className="w-full h-0.5 bg-current rounded-full" />
                <div className="w-3/4 h-0.5 bg-current rounded-full" />
                <div className="w-full h-0.5 bg-current rounded-full" />
              </div>
              {backlogTasks.length > 0 && (
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-2 h-2 bg-[var(--color-aura-mint)] rounded-full z-20" />
              )}
            </button>

            <div className="relative flex flex-col items-center">
              <motion.button 
                onPointerDown={handleResetStart}
                onPointerUp={handleResetCancel}
                onPointerLeave={handleResetCancel}
                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-heavy flex items-center justify-center text-white border border-white/20 hover:bg-white/10 transition-colors overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/5" />
                <motion.div 
                  className="absolute inset-0 bg-[var(--color-aura-pink)]/40 origin-bottom"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: isResetting ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: "linear" }}
                />
                <RefreshCw 
                  size={22} 
                  strokeWidth={1.5}
                  className={`relative z-10 transition-all duration-300 ${isResetting ? 'rotate-180' : ''}`}
                />
              </motion.button>
              <span className="absolute -bottom-5 text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-white/30 pointer-events-none">
                Hold
              </span>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPourModeOpen(true)}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-heavy flex items-center justify-center text-white border border-white/20 hover:bg-white/10 transition-colors overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/5" />
              <span className="relative z-10 text-3xl font-light leading-none mb-1">+</span>
            </motion.button>

            <button 
              onClick={() => router.push('/dashboard')}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-heavy flex items-center justify-center text-white border border-white/20 hover:bg-white/10 transition-colors overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/5" />
              <LayoutDashboard size={22} strokeWidth={1.5} className="relative z-10" />
            </button>
          </div>
        </div>

      {/* --- Overlays --- */}
      <PourModeSheet
        isOpen={isPourModeOpen}
        onClose={() => setPourModeOpen(false)}
        onSubmit={handleCreateTask}
      />

      <BacklogSheet 
        isOpen={isBacklogOpen} 
        onClose={() => setBacklogOpen(false)} 
        tasks={backlogTasks}
        onAddToToday={handleAddToToday}
        onDelete={handleDelete}
        onEmptyClick={() => {
          setBacklogOpen(false);
          setPourModeOpen(true);
        }}
      />

      <AnimatePresence>
        {focusedTask && (
          <TaskFocusModal 
            task={focusedTask}
            onClose={() => setFocusedTask(null)}
            onComplete={handleComplete}
            onReturnToPool={handleReturnToPool}
          />
        )}
      </AnimatePresence>
      
    </main>
  );
}
