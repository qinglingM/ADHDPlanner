"use client";

import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, Clock, Volume2, Trash2, Info, Star } from 'lucide-react';
import { Switch, Modal } from 'antd';
import { useState, useEffect, useCallback } from 'react';
import { formatTotalFocusTime, getTotalFocusTimeMs } from '@/lib/stats';

export default function SettingsClient() {
  const router = useRouter();
  const [sound, setSound] = useState(true);
  const [focusTimeLabel, setFocusTimeLabel] = useState('0s');

  const refreshFocusTimeLabel = useCallback(() => {
    setFocusTimeLabel(formatTotalFocusTime(getTotalFocusTimeMs()));
  }, []);

  useEffect(() => {
    refreshFocusTimeLabel();
    const onVisible = () => {
      if (document.visibilityState === 'visible') refreshFocusTimeLabel();
    };
    window.addEventListener('focus', refreshFocusTimeLabel);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('focus', refreshFocusTimeLabel);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refreshFocusTimeLabel]);

  const handleFreshStart = () => {
    Modal.confirm({
      title: 'This will remove everything. Start completely fresh?',
      okText: 'Fresh Start',
      cancelText: 'Cancel',
      okButtonProps: { style: { backgroundColor: 'var(--color-sage)', borderColor: 'var(--color-sage)', borderRadius: 20 } },
      cancelButtonProps: { style: { borderRadius: 20 } },
      icon: <Trash2 className="text-[var(--color-sage)] mt-1 mr-2" />,
      centered: true,
      onOk() {
        // Logic to clear all tasks
      },
    });
  };

  const GroupTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-xs sm:text-sm font-dotted text-white/50 px-4 sm:px-6 py-2 uppercase tracking-widest mt-4 sm:mt-6 mb-2">
      {children}
    </h3>
  );

  const Item = ({ icon, label, right, onClick, danger }: { icon: React.ReactNode; label: string; right?: React.ReactNode; onClick?: () => void; danger?: boolean }) => (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 glass-card rounded-[24px] sm:rounded-[32px] mb-2 sm:mb-3 hover:bg-white/20 transition-colors cursor-pointer border border-white/10 ${danger ? 'text-[var(--color-aura-pink)]' : 'text-white'}`}
    >
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${danger ? 'bg-[var(--color-aura-pink)]/20 text-[var(--color-aura-pink)]' : 'glass-dark text-white/80 border border-white/10'}`}>
          {icon}
        </div>
        <span className="text-base sm:text-lg font-sans font-light tracking-wide truncate">{label}</span>
      </div>
      <div className="flex items-center flex-shrink-0 ml-2">
        {right || <ChevronRight size={20} className="text-white/40" />}
      </div>
    </div>
  );

  return (
    <main className="flex flex-col min-h-[100dvh] bg-canvas safe-pt safe-pb max-w-md mx-auto px-4 sm:px-6">
      <div className="flex items-center gap-3 sm:gap-4 py-3 sm:py-4 mb-2 sm:mb-4">
        <button 
          onClick={() => router.push('/home')}
          className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white/70 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl sm:text-2xl font-sans font-light text-white tracking-wide">
          Settings
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-8 sm:pb-12 no-scrollbar scroll-smooth-ios">
        {/* Group 1: Preferences */}
        <div>
          <GroupTitle>Preferences</GroupTitle>
          <div className="flex flex-col">
            <Item 
              icon={<Clock size={20} strokeWidth={1.5} />} 
              label="Total focus time" 
              right={<span className="text-white/60 font-sans font-light text-base mr-2 tabular-nums">{focusTimeLabel}</span>} 
            />
            <Item 
              icon={<Volume2 size={20} strokeWidth={1.5} />} 
              label="Sound Effects" 
              right={<Switch checked={sound} onChange={setSound} style={{ backgroundColor: sound ? 'var(--color-aura-mint)' : 'rgba(255,255,255,0.2)' }} />} 
            />
          </div>
        </div>

        {/* Group 2: Data */}
        <div>
          <GroupTitle>Data</GroupTitle>
          <div className="flex flex-col">
            <Item 
              icon={<Trash2 size={20} strokeWidth={1.5} />} 
              label="Clear All Tasks" 
              onClick={handleFreshStart}
            />
          </div>
        </div>

        {/* Group 3: About */}
        <div className="mb-10">
          <GroupTitle>About</GroupTitle>
          <div className="flex flex-col">
            <Item 
              icon={<Info size={20} strokeWidth={1.5} />} 
              label="About This App" 
              onClick={() => router.push('/settings/about')}
            />
            <Item 
              icon={<Star size={20} strokeWidth={1.5} />} 
              label="Rate This App" 
            />
          </div>
        </div>

        {/* Version */}
        <div className="text-center pb-8 opacity-50">
          <p className="text-sm font-sans font-light text-white tracking-widest uppercase">Forgiving Planner</p>
          <p className="text-xs font-sans text-white/60 mt-1">Version 1.0</p>
        </div>
      </div>
    </main>
  );
}
