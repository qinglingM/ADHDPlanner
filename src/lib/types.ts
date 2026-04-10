export type TaskStatus = 'backlog' | 'active' | 'completed' | 'archived';
export type CreationSource = 'manual_input' | 'voice' | 'ai';

export interface Task {
  id: string; // from API
  content: string; // from API (max 500 chars)
  status: TaskStatus; // from API
  creationSource: CreationSource; // from API
  createdAt: string; // from API (ISO timestamp)
  completedAt?: string; // from API (ISO timestamp, only if status === 'completed')
  sortOrder: number; // from API
}

export interface UserStats {
  completions: number;
  resets: number;
  streak: number;
  lastWin?: {
    content: string;
    relativeTime: string;
  };
}
