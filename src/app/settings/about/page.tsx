"use client";

import { useRouter } from 'next/navigation';
import { ArrowLeft, Leaf } from 'lucide-react';

export default function About() {
  const router = useRouter();

  return (
    <main className="flex flex-col min-h-screen bg-[var(--color-canvas)] safe-pt safe-pb max-w-md mx-auto relative px-6">
      {/* Header */}
      <div className="flex items-center gap-4 py-4 mb-8">
        <button 
          onClick={() => router.push('/settings')}
          className="p-2 -ml-2 rounded-full hover:bg-[var(--color-linen)] text-[var(--color-stone)] transition-colors"
        >
          <ArrowLeft size={28} />
        </button>
        <h1 className="text-[140%] font-medium text-[var(--color-charcoal)]">
          About
        </h1>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-[32px] bg-[var(--color-sage)] flex items-center justify-center text-white mb-6 shadow-soft">
          <Leaf size={48} strokeWidth={1.5} />
        </div>
        
        <h2 className="text-[160%] font-medium text-[var(--color-charcoal)] mb-2">
          The Forgiving Planner
        </h2>
        <p className="text-[105%] text-[var(--color-stone)] font-medium mb-12">
          Version 1.0
        </p>

        <div className="bg-white rounded-[24px] p-8 shadow-soft text-left w-full mb-8">
          <p className="text-[110%] text-[var(--color-charcoal)] leading-relaxed mb-6">
            Traditional productivity tools emphasize what you haven&apos;t done. Overdue tasks, red warnings, and failure history accumulate, creating guilt and avoidance.
          </p>
          <p className="text-[110%] text-[var(--color-charcoal)] leading-relaxed">
            The Forgiving Planner is built differently. It&apos;s a digital safe haven that welcomes you back no matter how long you&apos;ve been away. No shame. No red alerts. Just a gentle space to start fresh, whenever you&apos;re ready.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-[105%] font-medium w-full px-4 mb-12">
          <button className="text-left text-[var(--color-stone)] hover:text-[var(--color-sage)] transition-colors py-2 border-b border-[var(--color-ash)]">
            Privacy Policy
          </button>
          <button className="text-left text-[var(--color-stone)] hover:text-[var(--color-sage)] transition-colors py-2 border-b border-[var(--color-ash)]">
            Terms of Service
          </button>
          <button className="text-left text-[var(--color-stone)] hover:text-[var(--color-sage)] transition-colors py-2 border-b border-[var(--color-ash)]">
            Credits
          </button>
        </div>
      </div>
    </main>
  );
}
