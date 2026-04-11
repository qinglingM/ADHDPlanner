import { motion, AnimatePresence } from 'framer-motion';
import { X, ListPlus } from 'lucide-react';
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
  const inputRef = useRef<HTMLTextAreaElement>(null);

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

  const handleClose = () => {
    const hasSeenWarning = localStorage.getItem('pour_mode_close_warning');
    if (!hasSeenWarning) {
      if (window.confirm("Your text will be lost if you leave. Close anyway? (We won't ask again.)")) {
        localStorage.setItem('pour_mode_close_warning', 'true');
        onClose();
      }
    } else {
      onClose();
    }
  };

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
            className="fixed inset-0 bg-[var(--color-canvas)]/40 z-40 backdrop-blur-[24px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex flex-col safe-pt safe-pb max-w-md mx-auto px-0"
          >
          {/* Background Aura for immersion */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--color-aura-mint)]/10 blur-[120px] rounded-full" />
          </div>

          {/* Full Page Input Area */}
          <div className="relative z-10 flex-1 flex flex-col px-5 sm:px-6 pt-10 sm:pt-16 pb-6 sm:pb-8">
            <div className="relative flex-1 flex">
              {!inputValue && (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-3 left-0 w-[3px] h-8 bg-white/80 rounded-full pointer-events-none"
                />
              )}
              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder={microcopy}
                className="w-full flex-1 bg-transparent border-none rounded-none py-2 outline-none text-xl sm:text-2xl md:text-3xl font-sans text-white placeholder-white/60 tracking-wide font-normal not-italic resize-none overflow-y-auto leading-relaxed appearance-none transform-gpu caret-white"
              />
            </div>
            
            {/* Bottom Actions anchored to bottom */}
            <div className="flex justify-between items-center mt-4">
              <button 
                onClick={handleClose}
                className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full glass-dark text-white/70 transition-all hover:bg-white/20 border border-white/10"
              >
                <X size={22} strokeWidth={1.5} />
              </button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                disabled={!inputValue.trim()}
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all flex items-center justify-center border ${
                  inputValue.trim() 
                    ? 'bg-white text-[#121A16] scale-100 border-white' 
                    : 'bg-white/10 text-white/50 cursor-not-allowed scale-95 border-white/10'
                }`}
              >
                <ListPlus size={22} strokeWidth={1.5} />
              </motion.button>
            </div>
          </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
