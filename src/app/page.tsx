"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingCompleted = localStorage.getItem('onboarding_completed');
    
    const timer = setTimeout(() => {
      if (onboardingCompleted) {
        router.push('/home');
      } else {
        router.push('/onboarding');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-canvas)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4"
      >
        {/* Pothos Leaf App Icon */}
        <div className="w-24 h-24 glass rounded-[32px] flex items-center justify-center text-[var(--color-aura-mint)] shadow-glass animate-breathing">
          <Leaf size={48} strokeWidth={1} />
        </div>
        <h1 className="text-[140%] font-[var(--font-serif)] text-[var(--color-charcoal)] italic tracking-wide">
          Forgiving Planner
        </h1>
      </motion.div>
    </main>
  );
}
