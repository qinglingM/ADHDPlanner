"use client";

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '@/lib/types';
import { mockTasks } from '@/lib/mockData';
import { Leaf, Settings, BarChart2, RefreshCw, Pencil } from 'lucide-react';
import { TaskCard } from '@/components/TaskCard';
import { BacklogSheet } from '@/components/BacklogSheet';
import { TaskFocusModal } from '@/components/TaskFocusModal';
import { PourModeSheet } from '@/components/PourModeSheet';
import { useRouter } from 'next/navigation';

const HEALING_MESSAGES = [
  "Take a deep breath. Let's start again.",
  "Yesterday is cleared. Today is still yours.",
  "It's okay. Right now is a perfectly good time to begin.",
  "You chose to let go. That takes courage.",
  "Clean slate. No strings attached."
];

export default function Home() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  
  // States
  const [isBacklogOpen, setBacklogOpen] = useState(false);
  const [isPourModeOpen, setPourModeOpen] = useState(false);
  const [focusedTask, setFocusedTask] = useState<Task | null>(null);
  const [healingMessage, setHealingMessage] = useState<string | null>(null);
  
  // Reset logic
  const [isResetting, setIsResetting] = useState(false);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Derived state
  const activeTasks = tasks.filter(t => t.status === 'active').sort((a, b) => a.sortOrder - b.sortOrder);
  const backlogTasks = tasks.filter(t => t.status === 'backlog').sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // --- Handlers ---
  
  const handleCreateTask = (text: string) => {
    if (!text.trim()) return;
    
    const newTask: Task = {
      id: `t-${Date.now()}`,
      content: text.trim(),
      status: 'backlog',
      creationSource: 'manual_input',
      createdAt: new Date().toISOString(),
      sortOrder: Date.now(),
    };
    
    setTasks(prev => [...prev, newTask]);
    
    // Vibrate gently to confirm
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  const handleComplete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleReturnToPool = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'backlog' } : t
    ));
  };

  const handleAddToToday = (id: string) => {
    if (activeTasks.length >= 3) {
      return;
    }
    
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'active', sortOrder: Date.now() } : t
    ));
  };

  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // The Absolution Reset
  const handleResetStart = () => {
    if (activeTasks.length === 0) return;
    
    setIsResetting(true);
    resetTimerRef.current = setTimeout(() => {
      setTasks(prev => prev.map(t => 
        t.status === 'active' ? { ...t, status: 'backlog' } : t
      ));
      
      const randomMsg = HEALING_MESSAGES[Math.floor(Math.random() * HEALING_MESSAGES.length)];
      setHealingMessage(randomMsg);
      setIsResetting(false);
      
      setTimeout(() => setHealingMessage(null), 3000);
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(40);
      }
    }, 800);
  };

  const handleResetCancel = () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setIsResetting(false);
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-[var(--color-canvas)]">
      {/* --- Immersive Background Orbs --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden>
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, -60, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-[var(--color-aura-mint)]/30 blur-[100px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-[var(--color-aura-pink)]/20 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, 30, 0], y: [0, 80, 0], scale: [1.1, 0.9, 1.1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 left-10 w-[500px] h-[500px] bg-[var(--color-aura-cyan)]/25 blur-[100px] rounded-full" 
        />
      </div>

      <main className="relative z-10 flex flex-col min-h-screen safe-pt safe-pb">
        
        {/* --- Top Header --- */}
        <div className="px-6 pt-4 pb-2 flex justify-between items-center bg-white/10 backdrop-blur-md">
          <h1 className="text-[160%] font-[var(--font-serif)] text-[var(--color-charcoal)] tracking-tight italic">
            Forgiving Planner
          </h1>
          <button 
            onClick={() => router.push('/settings')}
            className="p-2 -mr-2 rounded-full hover:bg-[var(--color-linen)] text-[var(--color-stone)] transition-colors glass-dark"
          >
            <Settings size={26} />
          </button>
        </div>

        {/* --- Zone B: Focus Zone --- */}
        <div 
          className={`flex-1 flex flex-col px-6 pb-12 overflow-hidden relative ${activeTasks.length === 0 ? 'cursor-pointer' : ''}`}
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
                <h2 className="text-[140%] font-medium text-[var(--color-charcoal)] leading-relaxed italic">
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
                  <div className="w-24 h-24 rounded-full glass flex items-center justify-center mb-8 shadow-glass animate-breathing">
                    <Leaf size={40} className="text-[var(--color-aura-mint)]" strokeWidth={1.5} />
                  </div>
                  <p className="text-[130%] font-[var(--font-serif)] text-[var(--color-stone)] px-8 leading-relaxed italic tracking-wide">
                    Pull something up from below,<br />or drop something in.
                  </p>
                </motion.div>
              ) : (
                <div className="w-full flex flex-col gap-4">
                  <AnimatePresence mode="popLayout">
                    {activeTasks.map(task => (
                      <TaskCard 
                        key={task.id} 
                        task={task} 
                        onComplete={handleComplete} 
                        onReturnToPool={handleReturnToPool} 
                        onClick={setFocusedTask}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>

        {/* --- Floating Action Button (Pour Mode) --- */}
        <div className="absolute bottom-[110px] right-6 z-30">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPourModeOpen(true)}
            className="w-16 h-16 rounded-full glass text-[var(--color-charcoal)] shadow-elevated flex items-center justify-center hover:bg-white/60 transition-colors"
          >
            <Pencil size={28} strokeWidth={1.5} />
          </motion.button>
        </div>

        {/* --- Zone C: Safety Net Strip (Glassmorphism Footer) --- */}
        <div className="px-5 pb-6 pt-4 mt-auto">
          <div className="w-full glass rounded-[36px] p-2 flex items-center justify-between shadow-elevated">
            {/* Pool Button */}
            <button 
              onClick={() => setBacklogOpen(true)}
              className="flex items-center gap-3 px-6 py-4 rounded-[28px] hover:bg-white/40 transition-colors"
            >
              <span className="font-[var(--font-serif)] font-medium text-[115%] tracking-wide text-[var(--color-charcoal)] italic">Pool</span>
              <div className="bg-[var(--color-charcoal)] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-soft">
                {backlogTasks.length}
              </div>
            </button>

            {/* Reset Button */}
            <div className="relative flex items-center justify-center">
              <motion.button 
                onPointerDown={handleResetStart}
                onPointerUp={handleResetCancel}
                onPointerLeave={handleResetCancel}
                className="w-16 h-16 rounded-full glass-dark flex items-center justify-center shadow-soft z-10 relative overflow-hidden group"
              >
                <motion.div 
                  className="absolute inset-0 bg-[var(--color-aura-mint)]/40 origin-bottom"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: isResetting ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: "linear" }}
                />
                <RefreshCw 
                  size={26} 
                  className={`relative z-10 transition-all duration-300 ${isResetting ? 'rotate-180 text-[var(--color-charcoal)]' : 'text-[var(--color-charcoal)]/60'}`} 
                  strokeWidth={2} 
                />
              </motion.button>
            </div>

            {/* Dashboard Button */}
            <button 
              onClick={() => router.push('/dashboard')}
              className="w-16 h-16 rounded-[28px] flex items-center justify-center text-[var(--color-charcoal)] hover:bg-white/40 transition-colors"
            >
              <BarChart2 size={26} strokeWidth={1.5} />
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
    </div>
  );
}
