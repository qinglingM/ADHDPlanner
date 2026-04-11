import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '@/lib/types';
import { TaskCard } from '@/components/TaskCard';

interface ActivePlanCardProps {
  tasks: Task[];
  onComplete: (id: string) => void;
  onReturnToPool: (id: string) => void;
  onClick: (task: Task) => void;
}

export function ActivePlanCard({
  tasks,
  onComplete,
  onReturnToPool,
  onClick,
}: ActivePlanCardProps) {
  return (
    <div className="w-full rounded-[32px] sm:rounded-[42px] border border-white/20 bg-[rgba(255,255,255,0.14)] px-4 sm:px-5 pt-5 sm:pt-8 pb-4 sm:pb-5 backdrop-blur-[28px]">
      <div className="flex min-h-[80px] sm:min-h-[120px] items-center justify-center px-4 text-center mb-3 sm:mb-4">
        <h2 className="font-dotted text-[clamp(2.5rem,9vw,4.5rem)] uppercase leading-[0.92] tracking-[0.35rem] text-white/95">
          Your
          <br />
          Plan
        </h2>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4">
        <AnimatePresence mode="popLayout">
          {tasks.map((task, index) => (
            <motion.div key={task.id} layout>
              <TaskCard
                task={task}
                onComplete={onComplete}
                onReturnToPool={onReturnToPool}
                onClick={onClick}
                roundedClass="rounded-full"
                variant="embedded"
                isHighlighted={index === 0}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
