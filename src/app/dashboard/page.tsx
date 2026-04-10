"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Leaf, TrendingUp } from 'lucide-react';
import { mockUserStats } from '@/lib/mockData';

type Period = 'This Week' | 'This Month' | 'All Time';

export default function Dashboard() {
  const router = useRouter();
  const [period, setPeriod] = useState<Period>('This Week');

  // Multipliers just for mock data visual difference
  const mult = period === 'This Week' ? 1 : period === 'This Month' ? 3 : 12;

  return (
    <main className="flex flex-col min-h-screen bg-[var(--color-canvas)] safe-pt safe-pb max-w-md mx-auto relative px-6">
      {/* Header */}
      <div className="flex items-center gap-4 py-4 mb-2">
        <button 
          onClick={() => router.push('/home')}
          className="p-2 -ml-2 rounded-full hover:bg-[var(--color-linen)] text-[var(--color-stone)] transition-colors"
        >
          <ArrowLeft size={28} />
        </button>
        <h1 className="text-[140%] font-medium text-[var(--color-charcoal)]">
          Your Growth <span className="inline-block translate-y-[-2px]">🌿</span>
        </h1>
      </div>

      {/* Period Toggle */}
      <div className="flex bg-[var(--color-linen)] rounded-full p-1 mb-8 shadow-inner">
        {['This Week', 'This Month', 'All Time'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p as Period)}
            className={`flex-1 py-2 text-[95%] font-medium rounded-full transition-all duration-300 ${
              period === p 
                ? 'bg-white text-[var(--color-charcoal)] shadow-[0_2px_8px_rgba(0,0,0,0.05)]' 
                : 'text-[var(--color-stone)] hover:text-[var(--color-charcoal)]'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Cards List */}
      <div className="flex flex-col gap-4">
        {mockUserStats.completions === 0 && mockUserStats.resets === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-60">
            <Leaf size={48} className="text-[var(--color-stone)] mb-6" strokeWidth={1.5} />
            <p className="text-[110%] text-[var(--color-stone)] text-center leading-relaxed max-w-[240px]">
              Your story starts with the first small thing you do.
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ staggerChildren: 0.1 }}
            className="flex flex-col gap-4"
          >
            {/* Card 1: Completions */}
            <motion.div 
              className="bg-white rounded-[28px] p-8 shadow-[0_8px_30px_rgba(44,42,40,0.04)] relative overflow-hidden"
              whileHover={{ scale: 1.01 }}
            >
              <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
                <Leaf size={100} className="text-[var(--color-terracotta)]" />
              </div>
              <h3 className="text-[300%] font-[var(--font-serif)] font-medium text-[var(--color-terracotta)] leading-none mb-2">
                {mockUserStats.completions * mult}
              </h3>
              <p className="text-[110%] text-[var(--color-charcoal)] font-medium">things you got done</p>
            </motion.div>

            {/* Card 2: Resets */}
            <motion.div 
              className="bg-white rounded-[28px] p-8 shadow-[0_8px_30px_rgba(44,42,40,0.04)] relative overflow-hidden"
              whileHover={{ scale: 1.01 }}
            >
              <h3 className="text-[300%] font-[var(--font-serif)] font-medium text-[var(--color-sage)] leading-none mb-2">
                {mockUserStats.resets * mult}
              </h3>
              <p className="text-[110%] text-[var(--color-charcoal)] font-medium mb-1">times you chose to start fresh</p>
              <p className="text-[95%] text-[var(--color-stone)] leading-relaxed">That&apos;s self-compassion, not failure.</p>
            </motion.div>

            {/* Card 3: Streak */}
            {mockUserStats.streak > 0 && (
              <motion.div 
                className="bg-white rounded-[28px] p-8 shadow-[0_8px_30px_rgba(44,42,40,0.04)] flex items-center gap-5"
                whileHover={{ scale: 1.01 }}
              >
                <div className="w-14 h-14 rounded-full bg-[var(--color-linen)] flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={28} className="text-[var(--color-sage)]" />
                </div>
                <div>
                  <p className="text-[110%] text-[var(--color-charcoal)] font-medium leading-tight">
                    You&apos;ve shown up for <span className="text-[var(--color-sage)]">{mockUserStats.streak} days</span>
                  </p>
                </div>
              </motion.div>
            )}

            {/* Card 4: Last Win */}
            {mockUserStats.lastWin && (
              <motion.div 
                className="bg-white rounded-[28px] p-8 shadow-[0_8px_30px_rgba(44,42,40,0.04)]"
                whileHover={{ scale: 1.01 }}
              >
                <p className="text-[95%] text-[var(--color-stone)] mb-3">
                  Your most recent completion:
                </p>
                <div className="pl-4 border-l-[3px] border-[var(--color-terracotta)]">
                  <p className="text-[110%] text-[var(--color-charcoal)] font-medium line-clamp-2 leading-relaxed">
                    &quot;{mockUserStats.lastWin.content}&quot;
                  </p>
                  <p className="text-[90%] text-[var(--color-stone)] mt-2">
                    {mockUserStats.lastWin.relativeTime}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </main>
  );
}
