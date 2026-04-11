import { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Task } from '@/lib/types';
import { Check, RotateCcw } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onReturnToPool: (id: string) => void;
  onClick: (task: Task) => void;
  roundedClass?: string;
  variant?: 'default' | 'embedded';
  isHighlighted?: boolean;
}

export function TaskCard({
  task,
  onComplete,
  onReturnToPool,
  onClick,
  roundedClass = 'rounded-full',
  variant = 'default',
  isHighlighted = false,
}: TaskCardProps) {
  const x = useMotionValue(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const isEmbedded = variant === 'embedded';

  // Background color transforms based on drag direction
  const bg = useTransform(
    x,
    [-100, 0, 100],
    ['var(--color-aura-pink)', 'rgba(255,255,255,0)', 'var(--color-aura-cyan)']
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
      <div className={`relative w-full overflow-hidden ${roundedClass} group`}>
        {/* Background Actions reveal */}
        <motion.div 
          style={{ backgroundColor: bg }}
          className="absolute inset-0 flex items-center justify-between px-5 sm:px-8"
        >
          {/* Left Action (Return to Pool) */}
          <motion.div style={{ opacity: opacityLeft }} className="flex items-center gap-2 text-white">
            <RotateCcw size={20} strokeWidth={2} />
            <span className="font-medium text-sm tracking-widest uppercase">POOL</span>
          </motion.div>
          
          {/* Right Action (Complete) */}
          <motion.div style={{ opacity: opacityRight }} className="flex items-center gap-2 text-white">
            <span className="font-medium text-sm tracking-widest uppercase">DONE</span>
            <Check size={20} strokeWidth={2} />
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
        className={[
          'relative z-10 w-full cursor-pointer flex items-center transition-shadow duration-300 gap-3 sm:gap-4',
          roundedClass,
          isEmbedded
            ? `min-h-[72px] sm:min-h-[88px] px-4 sm:px-6 py-4 sm:py-5 border border-white/10 backdrop-blur-[24px] ${
                isHighlighted
                  ? 'bg-[var(--color-aura-pink)]/25 text-white'
                  : 'bg-[rgba(255,255,255,0.14)] text-white'
              }`
            : 'min-h-[60px] sm:min-h-[72px] glass-card px-4 sm:px-6 py-3 sm:py-4 border border-white/20',
        ].join(' ')}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        layout
      >
        <div
          className={[
            'flex-shrink-0 flex items-center justify-center transition-colors',
            isEmbedded
              ? 'w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white/85 text-transparent'
              : 'w-4 h-4 sm:w-5 sm:h-5 rounded-full border-[1.5px] border-white/40',
          ].join(' ')}
        />
        <p
          className={[
            'flex-1 leading-tight tracking-wide',
            isEmbedded
              ? `font-sans text-base sm:text-lg ${
                  isHighlighted ? 'text-white/95 font-light' : 'text-white/82 font-light'
                }`
              : 'text-sm sm:text-base font-sans text-white/90 font-light',
          ].join(' ')}
        >
          {task.content}
        </p>
      </motion.div>
    </div>
  );
}
