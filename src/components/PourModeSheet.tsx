import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const MICROCOPIES = [
  "Write whatever comes to mind",
  "Two words are fine",
  "Just write whatever comes to mind",
  "Just jot it down now; we'll deal with it later"
];

interface PourModeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (text: string) => void;
}

export function PourModeSheet({ isOpen, onClose, onSubmit }: PourModeSheetProps) {
  const [inputValue, setInputValue] = useState('');
  const [microcopy, setMicrocopy] = useState(MICROCOPIES[0]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMicrocopy(MICROCOPIES[Math.floor(Math.random() * MICROCOPIES.length)]);
      // Small delay to allow animation to start before focusing to avoid keyboard jump
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      // Clear input when closed
      setInputValue('');
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    onSubmit(inputValue.trim());
    setInputValue('');
    // Re-focus to allow continuous typing
    setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/20 z-40 backdrop-blur-[12px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex flex-col safe-pt safe-pb max-w-md mx-auto"
          >
          {/* Background Aura for immersion */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--color-aura-mint)]/10 blur-[120px] rounded-full" />
          </div>

          {/* Header with Close Button */}
          <div className="relative z-10 flex justify-end px-6 pt-4 pb-2">
            <button 
              onClick={onClose}
              className="p-3 rounded-full glass-dark text-[var(--color-stone)] transition-all hover:scale-110"
            >
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>

          {/* Full Page Input Area */}
          <div className="relative z-10 flex-1 flex flex-col justify-center px-6 pb-[20vh]">
            <div className="w-full relative flex flex-col glass-card rounded-[40px] p-8 shadow-elevated">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder={microcopy}
                className="w-full bg-transparent border-none outline-none text-[140%] font-[var(--font-serif)] text-[var(--color-charcoal)] placeholder-[var(--color-stone)] italic tracking-tight"
              />
              <div className="flex justify-end mt-8">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSubmit}
                  disabled={!inputValue.trim()}
                  className={`p-4 rounded-full transition-all ${
                    inputValue.trim() 
                      ? 'bg-[var(--color-charcoal)] text-white shadow-elevated scale-100' 
                      : 'bg-[var(--color-ash)]/50 text-[var(--color-stone)] cursor-not-allowed scale-95'
                  }`}
                >
                  <ArrowDown size={28} strokeWidth={2} />
                </motion.button>
              </div>
            </div>
          </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
