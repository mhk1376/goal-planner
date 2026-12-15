export type TimeframeId = 'short' | 'medium' | 'long';

export interface Timeframe {
  id: TimeframeId;
  title: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const TIMEFRAMES: Record<TimeframeId, Timeframe> = {
  short: {
    id: 'short',
    title: 'کوتاه‌مدت',
    description: 'اهداف روزانه تا هفتگی',
    icon: '📅',
    color: '#4CAF50',
    bgColor: '#E8F5E9',
  },
  medium: {
    id: 'medium',
    title: 'میان‌مدت',
    description: 'اهداف ماهانه تا فصلی',
    icon: '📊',
    color: '#2196F3',
    bgColor: '#E3F2FD',
  },
  long: {
    id: 'long',
    title: 'بلندمدت',
    description: 'اهداف سالانه و استراتژیک',
    icon: '🎯',
    color: '#9C27B0',
    bgColor: '#F3E5F5',
  },
};

export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskPriorityInfo {
  value: TaskPriority;
  label: string;
  color: string;
  bgColor: string;
}

export const TASK_PRIORITIES: Record<TaskPriority, TaskPriorityInfo> = {
  low: { value: 'low', label: 'کم', color: '#4CAF50', bgColor: '#E8F5E9' },
  medium: { value: 'medium', label: 'متوسط', color: '#FF9800', bgColor: '#FFF3E0' },
  high: { value: 'high', label: 'بالا', color: '#F44336', bgColor: '#FBE9E7' },
};

export interface BaseEntity {
  id: string;
  createdAt: number;
  updatedAt: number;
}

export interface Goal extends BaseEntity {
  timeframe: TimeframeId;
  title: string;
  description: string;
  targetDate: number;
  isCompleted: boolean;
}

export interface Project extends BaseEntity {
  goalId: string;
  title: string;
  description: string;
  color: string;
  isCompleted: boolean;
}

export interface Task extends BaseEntity {
  projectId: string;
  title: string;
  description: string;
  dueDate: number;
  priority: TaskPriority;
  isCompleted: boolean;
  completedAt: number;
}

export interface AppData {
  goals: Goal[];
  projects: Project[];
  tasks: Task[];
}

export type ViewMode = 'goals' | 'projects' | 'tasks';

export interface NavigationState {
  view: ViewMode;
  selectedGoalId: string | null;
  selectedProjectId: string | null;
  selectedTimeframe: TimeframeId | null;
}