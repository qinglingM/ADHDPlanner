import { UserStats } from './types';

// --- Storage Keys ---
const COMPLETIONS_KEY = 'stats_completions';
const RESETS_KEY = 'stats_resets';
const STREAK_KEY = 'stats_streak';
const FOCUS_TIME_MS_KEY = 'stats_focus_time_total_ms';

// --- Event types persisted as JSON arrays in localStorage ---
interface CompletionEvent {
  taskContent: string;
  timestamp: string; // ISO
}

interface ResetEvent {
  timestamp: string; // ISO
}

interface StreakData {
  current: number;
  lastActiveDate: string; // YYYY-MM-DD
}

// --- Helpers ---
function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setHours(0, 0, 0, 0);
  d.setDate(diff);
  return d;
}

function startOfMonth(date: Date): Date {
  const d = new Date(date);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// --- Public: Record events ---

export function recordCompletion(taskContent: string): void {
  const events = readJSON<CompletionEvent[]>(COMPLETIONS_KEY, []);
  events.push({ taskContent, timestamp: new Date().toISOString() });
  writeJSON(COMPLETIONS_KEY, events);
  updateStreak();
}

export function recordReset(): void {
  const events = readJSON<ResetEvent[]>(RESETS_KEY, []);
  events.push({ timestamp: new Date().toISOString() });
  writeJSON(RESETS_KEY, events);
  updateStreak();
}

/** Total milliseconds spent in focus (timer running) across all sessions. */
export function getTotalFocusTimeMs(): number {
  const n = readJSON<number>(FOCUS_TIME_MS_KEY, 0);
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : 0;
}

export function addFocusTimeMs(ms: number): void {
  if (!Number.isFinite(ms) || ms <= 0) return;
  const prev = getTotalFocusTimeMs();
  writeJSON(FOCUS_TIME_MS_KEY, prev + Math.round(ms));
}

/** Human-readable total focus duration for settings UI. */
export function formatTotalFocusTime(totalMs: number): string {
  const sec = Math.floor(totalMs / 1000);
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (min < 60) {
    return remSec > 0 ? `${min}m ${remSec}s` : `${min}m`;
  }
  const h = Math.floor(min / 60);
  const remMin = min % 60;
  return remMin > 0 ? `${h}h ${remMin}m` : `${h}h`;
}

function updateStreak(): void {
  const today = toDateKey(new Date());
  const streak = readJSON<StreakData>(STREAK_KEY, { current: 0, lastActiveDate: '' });

  if (streak.lastActiveDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = toDateKey(yesterday);

  if (streak.lastActiveDate === yesterdayKey) {
    streak.current += 1;
  } else {
    streak.current = 1;
  }
  streak.lastActiveDate = today;
  writeJSON(STREAK_KEY, streak);
}

// --- Public: Read stats ---

type Period = 'This Week' | 'This Month' | 'All Time';

function filterByPeriod<T extends { timestamp: string }>(events: T[], period: Period): T[] {
  if (period === 'All Time') return events;

  const now = new Date();
  const cutoff = period === 'This Week' ? startOfWeek(now) : startOfMonth(now);

  return events.filter(e => new Date(e.timestamp) >= cutoff);
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function getStats(period: Period): UserStats {
  const allCompletions = readJSON<CompletionEvent[]>(COMPLETIONS_KEY, []);
  const allResets = readJSON<ResetEvent[]>(RESETS_KEY, []);
  const streak = readJSON<StreakData>(STREAK_KEY, { current: 0, lastActiveDate: '' });

  const completions = filterByPeriod(allCompletions, period);
  const resets = filterByPeriod(allResets, period);

  const lastCompletion = completions.length > 0 ? completions[completions.length - 1] : null;

  return {
    completions: completions.length,
    resets: resets.length,
    streak: streak.current,
    lastWin: lastCompletion
      ? { content: lastCompletion.taskContent, relativeTime: relativeTime(lastCompletion.timestamp) }
      : undefined,
  };
}
