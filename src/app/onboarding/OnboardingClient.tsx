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

export default function OnboardingClient() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < ONBOARDING_SCREENS.length - 1) {
      setStep(step + 1);
    }
  };

  const handleStart = () => {
    localStorage.setItem('onboarding_completed', 'true');
    router.push('/home');
  };

  const currentScreen = ONBOARDING_SCREENS[step];

  return (
    <main className="relative flex flex-col min-h-[100dvh] bg-canvas safe-pt safe-pb px-6 overflow-hidden">
      {/* Immersive Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, -60, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-[var(--color-aura-mint)]/10 blur-[100px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-[var(--color-aura-pink)]/10 blur-[120px] rounded-full" 
        />
      </div>

      {!currentScreen?.isLast && (
        <button 
          onClick={handleStart}
          className="absolute top-6 right-6 safe-pt text-white/50 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors z-20"
        >
          Skip
        </button>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div 
            key={`screen-${step}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center text-center max-w-[85vw] sm:max-w-[320px]"
          >
            <div className="h-[clamp(120px,25vh,200px)] flex items-center justify-center mb-6 sm:mb-10">
              <div className="w-[clamp(7rem,20vw,10rem)] h-[clamp(7rem,20vw,10rem)] rounded-full glass flex items-center justify-center animate-breathing border border-white/20">
                {currentScreen.icon}
              </div>
            </div>
            <h2 className="text-[clamp(1.5rem,5.5vw,1.875rem)] font-sans font-light text-white mb-4 sm:mb-6 leading-tight tracking-tight">
              {currentScreen.headline}
            </h2>
            {currentScreen.body && (
              <p className="text-[clamp(0.875rem,3.2vw,1rem)] font-sans font-light text-white/70 leading-relaxed">
                {currentScreen.body}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Action Area (Dots + Button) */}
      <div className="relative z-10 mt-auto mb-6 sm:mb-10 flex flex-col items-center gap-6 sm:gap-10">
        <div className="flex gap-3">
          {ONBOARDING_SCREENS.map((_, i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-white' : 'w-2 bg-white/20'}`} 
            />
          ))}
        </div>

        <motion.button 
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          className="w-full max-w-[320px] h-14 sm:h-16 rounded-full glass-card flex items-center justify-center gap-3 text-base sm:text-lg font-sans font-light text-white border border-white/20"
          onClick={currentScreen.isLast ? handleStart : handleNext}
        >
          {currentScreen.isLast ? "Create My Space" : "Next"}
          {!currentScreen.isLast && <ArrowRight size={22} />}
        </motion.button>
      </div>
    </main>
  );
}
