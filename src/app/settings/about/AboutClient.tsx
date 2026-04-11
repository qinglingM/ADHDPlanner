"use client";

import { useRouter } from 'next/navigation';
import { ArrowLeft, Leaf } from 'lucide-react';

export default function AboutClient() {
  const router = useRouter();

  return (
    <main className="flex flex-col min-h-[100dvh] bg-canvas safe-pt safe-pb max-w-md mx-auto relative px-4 sm:px-6">
      <div className="flex items-center gap-3 sm:gap-4 py-3 sm:py-4 mb-4 sm:mb-8">
        <button 
          onClick={() => router.push('/settings')}
          className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white/70 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl sm:text-2xl font-sans font-light text-white tracking-wide">
          About
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth-ios">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full glass-dark flex items-center justify-center text-white mb-4 sm:mb-6 border border-white/20">
            <Leaf size={40} strokeWidth={1} className="sm:hidden" />
            <Leaf size={48} strokeWidth={1} className="hidden sm:block" />
          </div>
          
          <h2 className="text-xl sm:text-2xl font-sans font-light text-white mb-2 tracking-wide">
            Forgiving Planner
          </h2>
          <p className="text-xs sm:text-sm font-sans text-white/50 mb-8 sm:mb-12 uppercase tracking-widest">
            Version 1.0
          </p>

          <div className="glass-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 text-left w-full mb-6 sm:mb-8 border border-white/20">
            <p className="text-sm sm:text-base text-white/90 font-sans font-light leading-relaxed mb-4 sm:mb-6">
              Traditional productivity tools emphasize what you haven&apos;t done. Overdue tasks, red warnings, and failure history accumulate, creating guilt and avoidance.
            </p>
            <p className="text-sm sm:text-base text-white/90 font-sans font-light leading-relaxed">
              This space is built differently. It&apos;s a digital safe haven that welcomes you back no matter how long you&apos;ve been away. No shame. No red alerts. Just a gentle space to start fresh, whenever you&apos;re ready.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4 text-sm sm:text-base font-sans font-light w-full px-2 sm:px-4 mb-8 sm:mb-12">
            <button className="text-left text-white/70 hover:text-white transition-colors py-3 border-b border-white/10">
              Privacy Policy
            </button>
            <button className="text-left text-white/70 hover:text-white transition-colors py-3 border-b border-white/10">
              Terms of Service
            </button>
            <button className="text-left text-white/70 hover:text-white transition-colors py-3 border-b border-white/10">
              Credits
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
