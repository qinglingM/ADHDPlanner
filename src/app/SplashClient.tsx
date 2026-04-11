"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function SplashClient() {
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
    <main className="flex flex-col items-center justify-center min-h-[100dvh] bg-canvas px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4"
      >
        <div className="mb-6 flex justify-center text-white">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="w-8 h-8 rounded-full border-t-2 border-r-2 border-white/80"
          />
        </div>
        <h1 className="text-[clamp(1.25rem,5vw,1.5rem)] font-sans text-white tracking-wide">
          Forgiving Planner <span className="opacity-50">|</span>
        </h1>
        <p className="font-dotted text-white/60 text-sm max-w-[80vw] text-center mt-6 leading-relaxed tracking-wider">
          Combining frosted glass, dynamic gradients, and a mix of clean sans-serif and dot-matrix typography creates a calm, distraction-free environment.
        </p>
      </motion.div>
    </main>
  );
}
