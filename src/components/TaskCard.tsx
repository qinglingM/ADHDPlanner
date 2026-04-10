import { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Task } from '@/lib/types';
import { Check, ArrowDown } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onReturnToPool: (id: string) => void;
  onClick: (task: Task) => void;
}

export function TaskCard({ task, onComplete, onReturnToPool, onClick }: TaskCardProps) {
  const x = useMotionValue(0);
  const [isSwiping, setIsSwiping] = useState(false);

  // Background color transforms based on drag direction
  const bg = useTransform(
    x,
    [-100, 0, 100],
    ['var(--color-aura-pink)', 'rgba(255,255,255,0)', 'var(--color-aura-mint)']
  );

  const opacityRight = useTransform(x, [0, 60], [0, 1]);
  const opacityLeft = useTransform(x, [0, -60], [0, 1]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsSwiping(false);
    const threshold = 120;
    if (info.offset.x > threshold) {
      onComplete(task.id);
    } else if (info.offset.x < -threshold) {
      onReturnToPool(task.id);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-[32px] group">
      {/* Background Actions reveal */}
      <motion.div 
        style={{ backgroundColor: bg }}
        className="absolute inset-0 flex items-center justify-between px-10"
      >
        {/* Left Action (Return to Pool) */}
        <motion.div style={{ opacity: opacityLeft }} className="flex items-center gap-3 text-[var(--color-charcoal)]">
          <ArrowDown size={24} strokeWidth={2.5} />
          <span className="font-bold text-[110%] tracking-tight italic">Pool</span>
        </motion.div>
        
        {/* Right Action (Complete) */}
        <motion.div style={{ opacity: opacityRight }} className="flex items-center gap-3 text-[var(--color-charcoal)]">
          <span className="font-bold text-[110%] tracking-tight italic">Done</span>
          <Check size={24} strokeWidth={2.5} />
        </motion.div>
      </motion.div>

      {/* The actual Card */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.6}
        onDragStart={() => setIsSwiping(true)}
        onDragEnd={handleDragEnd}
        style={{ x }}
        onClick={() => !isSwiping && onClick(task)}
        className="relative z-10 w-full min-h-[110px] glass-card rounded-[32px] px-8 py-7 cursor-pointer flex items-center transition-shadow duration-300"
        whileHover={{ y: -4, boxShadow: '0 16px 50px -8px rgba(64, 72, 74, 0.12)' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        layout
      >
        <p className="text-[130%] font-[var(--font-serif)] text-[var(--color-charcoal)] leading-relaxed italic tracking-normal">
          {task.content}
        </p>
      </motion.div>
    </div>
  );
}
