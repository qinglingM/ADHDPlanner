import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useEffect } from 'react';

export type ToastType = 'success' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  text: string;
  type: ToastType;
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] flex justify-center pointer-events-none px-3 sm:px-4 safe-pt pt-4 sm:pt-6">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-auto flex items-center gap-2.5 sm:gap-3.5 px-4 sm:px-5 py-3 sm:py-3.5 glass-heavy rounded-full border border-white/30 relative overflow-hidden max-w-[calc(100vw-2rem)]`}
          >
            {/* Subtle glow behind the toast based on type */}
            <div 
              className={`absolute inset-0 opacity-20 blur-xl rounded-full ${
                toast.type === 'success' ? 'bg-[var(--color-aura-mint)]' :
                toast.type === 'info' ? 'bg-[var(--color-aura-cyan)]' :
                'bg-[var(--color-aura-pink)]'
              }`}
            />
            
            <div className="relative z-10 flex items-center gap-3">
              {toast.type === 'success' && <CheckCircle2 size={20} className="text-[var(--color-aura-mint)]" strokeWidth={2.5} />}
              {toast.type === 'info' && <Info size={20} className="text-[var(--color-aura-cyan)]" strokeWidth={2.5} />}
              {toast.type === 'warning' && <AlertCircle size={20} className="text-[var(--color-aura-pink)]" strokeWidth={2.5} />}
              
              <span className="text-[13px] sm:text-[15px] font-sans font-medium text-white tracking-wide line-clamp-2">
                {toast.text}
              </span>
            </div>

            <button 
              onClick={onClose}
              className="relative z-10 ml-2 p-1 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={16} strokeWidth={2.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
