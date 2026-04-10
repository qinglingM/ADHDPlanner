"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout, Droplets, Grid2X2, RotateCcw, Leaf, ArrowRight } from 'lucide-react';

const ONBOARDING_SCREENS = [
  {
    icon: <Droplets size={64} className="text-[var(--color-aura-mint)]" strokeWidth={1} />,
    headline: "This is not a to-do list that yells at you.",
    body: "No overdue alerts. No guilt. Just a gentle space to start fresh, whenever you're ready."
  },
  {
    icon: <Grid2X2 size={64} className="text-[var(--color-aura-pink)]" strokeWidth={1} />,
    headline: "Throw anything in. Don't organize.",
    body: "A random thought? A vague worry? Just type it. We'll hold it for you — no due dates, no labels."
  },
  {
    icon: <Sprout size={64} className="text-[var(--color-aura-cyan)]" strokeWidth={1} />,
    headline: "Pick 1, 2, or 3 things. That's it.",
    body: "Your brain doesn't need a list of 47 tasks. Just pull out a few for today."
  },
  {
    icon: <RotateCcw size={64} className="text-[var(--color-aura-lemon)]" strokeWidth={1} />,
    headline: "Didn't finish? That's completely fine.",
    body: "Hit reset anytime. Unfinished tasks go back to the pool — no record, no shame. Tomorrow is a fresh page."
  },
  {
    icon: <Leaf size={64} className="text-[var(--color-aura-mint)]" strokeWidth={1} />,
    headline: "You're not broken. Let's start.",
    body: "",
    isLast: true
  }
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < ONBOARDING_SCREENS.length - 1) {
      setStep(step + 1);
    }
  };

  const handleSkip = () => {
    setStep(ONBOARDING_SCREENS.length); // Auth screen
  };

  const handleAuth = () => {
    localStorage.setItem('onboarding_completed', 'true');
    router.push('/home');
  };

  const currentScreen = ONBOARDING_SCREENS[step];
  const isAuthScreen = step === ONBOARDING_SCREENS.length;

  return (
    <main className="relative flex flex-col min-h-screen bg-[var(--color-canvas)] safe-pt safe-pb px-6 overflow-hidden">
      {/* Immersive Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, -60, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-[var(--color-aura-mint)]/20 blur-[100px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-[var(--color-aura-pink)]/15 blur-[120px] rounded-full" 
        />
      </div>

      {/* Skip Button */}
      {!isAuthScreen && !currentScreen?.isLast && (
        <button 
          onClick={handleSkip}
          className="absolute top-8 right-8 text-[var(--color-stone)] text-sm font-bold uppercase tracking-widest hover:text-[var(--color-charcoal)] transition-colors z-20 italic"
        >
          Skip
        </button>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!isAuthScreen ? (
            <motion.div 
              key={`screen-${step}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col items-center text-center max-w-[320px]"
            >
              <div className="h-[200px] flex items-center justify-center mb-10">
                <div className="w-40 h-40 rounded-[48px] glass flex items-center justify-center shadow-glass animate-breathing">
                  {currentScreen.icon}
                </div>
              </div>
              <h2 className="text-[190%] font-[var(--font-serif)] text-[var(--color-charcoal)] mb-6 leading-tight italic tracking-tight">
                {currentScreen.headline}
              </h2>
              {currentScreen.body && (
                <p className="text-[110%] text-[var(--color-stone)] leading-relaxed italic">
                  {currentScreen.body}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center w-full max-w-[340px]"
            >
              <div className="h-[180px] flex items-center justify-center mb-10">
                <div className="w-28 h-28 rounded-[36px] glass flex items-center justify-center shadow-glass animate-breathing">
                  <Leaf size={56} className="text-[var(--color-aura-mint)]" strokeWidth={1} />
                </div>
              </div>
              <h2 className="text-[180%] font-[var(--font-serif)] text-[var(--color-charcoal)] mb-12 text-center italic tracking-tight">
                Welcome to your<br/>safe space.
              </h2>
              
              <div className="flex flex-col gap-4 w-full">
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-16 rounded-[32px] bg-[var(--color-charcoal)] text-white text-[115%] font-[var(--font-serif)] italic shadow-elevated"
                  onClick={() => handleAuth()}
                >
                  Continue with Apple
                </motion.button>
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-16 rounded-[32px] glass-card text-[var(--color-charcoal)] text-[115%] font-[var(--font-serif)] italic shadow-glass"
                  onClick={() => handleAuth()}
                >
                  Continue with Google
                </motion.button>
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-14 rounded-[32px] text-[105%] font-[var(--font-serif)] italic text-[var(--color-stone)] hover:text-[var(--color-charcoal)] transition-colors"
                  onClick={() => handleAuth()}
                >
                  Continue with Email
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Action Area (Dots + Button) */}
      {!isAuthScreen && (
        <div className="relative z-10 mt-auto mb-10 flex flex-col items-center gap-10">
          {/* Pagination Dots */}
          <div className="flex gap-3">
            {ONBOARDING_SCREENS.map((_, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-[var(--color-charcoal)]' : 'w-2 bg-[var(--color-stone)]/30'}`} 
              />
            ))}
          </div>

          {/* Action Button */}
          <motion.button 
            whileHover={{ y: -4, boxShadow: '0 16px 50px -8px rgba(64, 72, 74, 0.12)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full max-w-[320px] h-16 rounded-[32px] glass-card flex items-center justify-center gap-3 text-[125%] font-[var(--font-serif)] italic text-[var(--color-charcoal)] shadow-glass"
            onClick={currentScreen.isLast ? handleSkip : handleNext}
          >
            {currentScreen.isLast ? "Create My Space" : "Next"}
            {!currentScreen.isLast && <ArrowRight size={22} />}
          </motion.button>
        </div>
      )}
    </main>
  );
}
