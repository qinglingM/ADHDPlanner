"use client";

import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, Clock, Vibrate, Volume2, Trash2, Download, User, LogOut, Info, Mail, Star } from 'lucide-react';
import { Switch, Modal } from 'antd';
import { useState } from 'react';

export default function Settings() {
  const router = useRouter();
  const [haptic, setHaptic] = useState(true);
  const [sound, setSound] = useState(true);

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
    <h3 className="text-[100%] font-medium text-[var(--color-stone)] px-6 py-2 uppercase tracking-wide">
      {children}
    </h3>
  );

  const Item = ({ icon, label, right, onClick, danger }: { icon: React.ReactNode; label: string; right?: React.ReactNode; onClick?: () => void; danger?: boolean }) => (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between px-6 py-4 bg-white hover:bg-[var(--color-linen)] transition-colors cursor-pointer border-b border-[var(--color-linen)] ${danger ? 'text-[var(--color-terracotta)]' : 'text-[var(--color-charcoal)]'}`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${danger ? 'bg-[var(--color-terracotta)]/10 text-[var(--color-terracotta)]' : 'bg-[var(--color-canvas)] text-[var(--color-stone)]'}`}>
          {icon}
        </div>
        <span className="text-[110%] font-medium">{label}</span>
      </div>
      <div className="flex items-center">
        {right || <ChevronRight size={20} className="text-[var(--color-stone)]" />}
      </div>
    </div>
  );

  return (
    <main className="flex flex-col min-h-screen bg-[var(--color-canvas)] safe-pt safe-pb max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4 mb-4">
        <button 
          onClick={() => router.push('/home')}
          className="p-2 -ml-2 rounded-full hover:bg-[var(--color-linen)] text-[var(--color-stone)] transition-colors"
        >
          <ArrowLeft size={28} />
        </button>
        <h1 className="text-[140%] font-medium text-[var(--color-charcoal)]">
          Settings
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-12">
        {/* Group 1: Preferences */}
        <div className="mb-8">
          <GroupTitle>Preferences</GroupTitle>
          <div className="overflow-hidden shadow-sm">
            <Item 
              icon={<Clock size={20} />} 
              label="Focus Timer" 
              right={<span className="text-[var(--color-stone)] font-medium text-[100%] mr-2">25 min</span>} 
            />
            <Item 
              icon={<Vibrate size={20} />} 
              label="Haptic Feedback" 
              right={<Switch checked={haptic} onChange={setHaptic} style={{ backgroundColor: haptic ? 'var(--color-sage)' : undefined }} />} 
            />
            <Item 
              icon={<Volume2 size={20} />} 
              label="Sound Effects" 
              right={<Switch checked={sound} onChange={setSound} style={{ backgroundColor: sound ? 'var(--color-sage)' : undefined }} />} 
            />
          </div>
        </div>

        {/* Group 2: Data */}
        <div className="mb-8">
          <GroupTitle>Data</GroupTitle>
          <div className="overflow-hidden shadow-sm">
            <Item 
              icon={<Trash2 size={20} />} 
              label="Clear All Tasks" 
              onClick={handleFreshStart}
            />
            <Item 
              icon={<Download size={20} />} 
              label="Export My Data" 
            />
          </div>
        </div>

        {/* Group 3: Account */}
        <div className="mb-8">
          <GroupTitle>Account</GroupTitle>
          <div className="overflow-hidden shadow-sm">
            <Item 
              icon={<User size={20} />} 
              label="Account Info" 
              right={<span className="text-[var(--color-stone)] font-medium text-[100%] mr-2">user@example.com</span>}
            />
            <Item 
              icon={<LogOut size={20} />} 
              label="Sign Out" 
            />
            <Item 
              icon={<Trash2 size={20} />} 
              label="Delete Account" 
              danger
            />
          </div>
        </div>

        {/* Group 4: About */}
        <div className="mb-8">
          <GroupTitle>About</GroupTitle>
          <div className="overflow-hidden shadow-sm">
            <Item 
              icon={<Info size={20} />} 
              label="About The Forgiving Planner" 
              onClick={() => router.push('/settings/about')}
            />
            <Item 
              icon={<Mail size={20} />} 
              label="Send Feedback" 
            />
            <Item 
              icon={<Star size={20} />} 
              label="Rate This App" 
            />
          </div>
        </div>

        {/* Version */}
        <div className="text-center pb-8 opacity-50">
          <p className="text-[95%] font-medium text-[var(--color-stone)]">The Forgiving Planner</p>
          <p className="text-[85%] text-[var(--color-stone)]">Version 1.0 (MVP)</p>
        </div>
      </div>
    </main>
  );
}
