import { Task, UserStats } from './types';

// Using mockData; dev team will replace with real API hook useFetchTasks()
export const mockTasks: Task[] = [
  {
    id: 't-1',
    content: 'Review the Q2 marketing strategy draft',
    status: 'active',
    creationSource: 'manual_input',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    sortOrder: 1,
  },
  {
    id: 't-2',
    content: 'Call mom to wish her happy birthday',
    status: 'active',
    creationSource: 'manual_input',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    sortOrder: 2,
  },
  {
    id: 't-3',
    content: 'Pay the electricity bill',
    status: 'backlog',
    creationSource: 'manual_input',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    sortOrder: 3,
  },
  {
    id: 't-4',
    content: 'Draft the email to investors',
    status: 'backlog',
    creationSource: 'manual_input',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    sortOrder: 4,
  },
  {
    id: 't-5',
    content: 'Look up flight tickets for the weekend trip',
    status: 'backlog',
    creationSource: 'manual_input',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    sortOrder: 5,
  }
];

export const mockUserStats: UserStats = {
  completions: 12,
  resets: 4,
  streak: 5,
  lastWin: {
    content: 'Finish the weekly report',
    relativeTime: '2 hours ago'
  }
};
