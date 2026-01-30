export type Priority = 'high' | 'medium' | 'low';

export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: Priority;
}

export interface PriorityConfig {
  borderColor: string;
  backgroundColor: string;
  badgeColor: string;
}

export const PRIORITY_CONFIG: Record<Priority, PriorityConfig> = {
  high: {
    borderColor: '#ff4757',
    backgroundColor: 'rgba(255, 71, 87, 0.15)',
    badgeColor: '#ff4757',
  },
  medium: {
    borderColor: '#ffa502',
    backgroundColor: 'rgba(255, 165, 2, 0.15)',
    badgeColor: '#ffa502',
  },
  low: {
    borderColor: '#00d4ff',
    backgroundColor: 'rgba(0, 212, 255, 0.15)',
    badgeColor: '#00d4ff',
  },
};
