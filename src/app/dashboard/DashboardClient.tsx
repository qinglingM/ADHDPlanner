"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Leaf, TrendingUp } from 'lucide-react';
import { UserStats } from '@/lib/types';
import { getStats } from '@/lib/stats';

type Period = 'This Week' | 'This Month' | 'All Time';

export default function DashboardClient() {
  const router = useRouter();
  const [period, setPeriod] = useState<Period>('This Week');
  const [stats, setStats] = useState<UserStats>({ completions: 0, resets: 0, streak: 0 });

  const loadStats = useCallback(() => {
    setStats(getStats(period));
  }, [period]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <main className="flex flex-col min-h-[100dvh] bg-canvas safe-pt safe-pb max-w-md mx-auto relative px-4 sm:px-6">
      {/* Header */}
      <div className="flex items-center gap-3 sm:gap-4 py-3 sm:py-4 mb-1 sm:mb-2">
        <button 
          onClick={() => router.push('/home')}
          className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white/70 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl sm:text-2xl font-sans font-light text-white tracking-wide">
          Your Growth <span className="inline-block translate-y-[-2px]">🌿</span>
        </h1>
      </div>

      {/* Period Toggle */}
      <div className="flex glass-card rounded-full p-1 mb-5 sm:mb-8 border border-white/10">
        {['This Week', 'This Month', 'All Time'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p as Period)}
            className={`flex-1 py-2 text-xs sm:text-sm font-sans font-light rounded-full transition-all duration-300 ${
              period === p 
                ? 'bg-white text-[#121A16]' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Cards List — scrollable on overflow */}
      <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth-ios pb-6">
        <div className="flex flex-col gap-3 sm:gap-4">
          {stats.completions === 0 && stats.resets === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 sm:py-20 opacity-60">
              <Leaf size={44} className="text-white/50 mb-5 sm:mb-6" strokeWidth={1} />
              <p className="text-base sm:text-lg font-sans font-light text-white/70 text-center leading-relaxed max-w-[240px]">
                Your story starts with the first small thing you do.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ staggerChildren: 0.1 }}
              className="flex flex-col gap-3 sm:gap-4"
            >
              <motion.div 
                className="glass-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 relative overflow-hidden border border-white/20"
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
                  <Leaf size={80} className="text-[var(--color-aura-pink)] sm:hidden" />
                  <Leaf size={100} className="text-[var(--color-aura-pink)] hidden sm:block" />
                </div>
                <h3 className="text-[clamp(2.5rem,10vw,3.75rem)] font-dotted font-bold text-[var(--color-aura-pink)] leading-none mb-3 sm:mb-4 tracking-widest">
                  {stats.completions}
                </h3>
                <p className="text-base sm:text-lg text-white/90 font-sans font-light tracking-wide">things you got done</p>
              </motion.div>

              <motion.div 
                className="glass-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 relative overflow-hidden border border-white/20"
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-[clamp(2.5rem,10vw,3.75rem)] font-dotted font-bold text-[var(--color-aura-mint)] leading-none mb-3 sm:mb-4 tracking-widest">
                  {stats.resets}
                </h3>
                <p className="text-base sm:text-lg text-white/90 font-sans font-light tracking-wide mb-1">times you chose to start fresh</p>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans font-light tracking-wide">That&apos;s self-compassion, not failure.</p>
              </motion.div>

              {stats.streak > 0 && (
              <motion.div 
                className="glass-card rounded-full px-4 sm:px-6 py-4 sm:py-5 flex items-center gap-4 sm:gap-5 border border-white/20"
                whileHover={{ scale: 1.02 }}
              >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-dark flex items-center justify-center flex-shrink-0 border border-white/10">
                    <TrendingUp size={20} className="text-[var(--color-aura-mint)]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm sm:text-base text-white font-sans font-light leading-tight tracking-wide">
                      You&apos;ve shown up for <span className="text-[var(--color-aura-mint)] font-medium">{stats.streak} days</span>
                    </p>
                  </div>
                </motion.div>
              )}

              {stats.lastWin && (
                <motion.div 
                  className="glass-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 border border-white/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-xs sm:text-sm text-white/60 mb-3 sm:mb-4 font-sans font-light tracking-wide uppercase">
                    Your most recent completion
                  </p>
                  <div className="pl-4 sm:pl-5 border-l-2 border-[var(--color-aura-pink)]">
                    <p className="text-lg sm:text-xl text-white font-sans font-light line-clamp-2 leading-relaxed">
                      &quot;{stats.lastWin.content}&quot;
                    </p>
                    <p className="text-xs sm:text-sm text-white/40 mt-2 sm:mt-3 font-sans font-light tracking-wide">
                      {stats.lastWin.relativeTime}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
